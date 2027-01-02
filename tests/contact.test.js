import test from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHandler, validateEnquiry, __resetRateLimit } from '../api/_handlers/contact.js';

function mockRes() {
  return {
    _status: 200, _headers: {}, _body: null,
    setHeader(k, v) { this._headers[k] = v; return this; },
    status(c) { this._status = c; return this; },
    json(d) { this._body = d; return this; },
  };
}

const NOW = 1_800_000_000_000;
const valid = (over = {}) => ({
  name: 'Ayesha Khan',
  email: 'ayesha@example.com',
  company: 'Example Foods',
  website: 'example.com',
  service: 'packaging-design',
  message: 'We need packaging for a new range of 12 spice SKUs launching next quarter.',
  budget: 'pkr-50k-150k',
  timeline: '1-3-months',
  started_at: NOW - 10_000,
  fax: '',
  ...over,
});
const req = (body, ip = '203.0.113.1', method = 'POST') => ({ method, headers: { 'x-forwarded-for': ip }, body });

function setup(env = {}, fetchImpl) {
  __resetRateLimit();
  const calls = [];
  const f = fetchImpl || (async (url, opts) => { calls.push({ url, opts }); return { ok: true, status: 200, json: async () => ({ success: true }) }; });
  return { handler: createHandler({ env, fetchImpl: f, now: () => NOW }), calls };
}

test('contact: rejects non-POST with 405 and Allow header', async () => {
  const { handler } = setup();
  const res = mockRes();
  await handler(req({}, '1.1.1.1', 'GET'), res);
  assert.equal(res._status, 405);
  assert.equal(res._headers.Allow, 'POST');
});

test('contact: validation errors return 422 with field messages', async () => {
  const { handler } = setup({ RESEND_API_KEY: 'test' });
  const res = mockRes();
  await handler(req(valid({ name: '', email: 'nope', service: 'hacking', message: 'short' })), res);
  assert.equal(res._status, 422);
  assert.deepEqual(Object.keys(res._body.fields).sort(), ['email', 'message', 'name', 'service']);
});

test('contact: validateEnquiry strips control chars, trims and lowercases email', () => {
  const { data, errors } = validateEnquiry(valid({ name: '  Ali\u0007 Raza ', email: 'ALI@Example.COM ' }));
  assert.equal(data.name, 'Ali Raza');
  assert.equal(data.email, 'ali@example.com');
  assert.deepEqual(errors, {});
});

test('contact: every budget on the page is accepted and reaches the email in words', async () => {
  const page = fs.readFileSync(new URL('../src/pages/contact.astro', import.meta.url), 'utf8');
  const values = [...page.matchAll(/v: '((?:pkr|usd)-[^']+)'/g)].map((m) => m[1]);
  assert.equal(values.length, 8);
  for (const budget of [...values, 'not-sure', '', '1500-5000']) assert.deepEqual(validateEnquiry(valid({ budget })).errors, {}, budget);
  const { handler, calls } = setup({ RESEND_API_KEY: 'test' });
  await handler(req(valid({ budget: 'pkr-150k-400k' })), mockRes());
  assert.match(JSON.parse(calls.at(-1).opts.body).text, /Budget: PKR 150,000 to 400,000/);
});

test('contact: rejects budget and timeline outside the allowed lists', () => {
  const { errors } = validateEnquiry(valid({ budget: '1 million', timeline: 'yesterday' }));
  assert.ok(errors.budget && errors.timeline);
});

test('contact: honeypot submission is silently accepted and nothing is sent', async () => {
  const { handler, calls } = setup({ RESEND_API_KEY: 'test' });
  const res = mockRes();
  await handler(req(valid({ fax: 'http://spam.example' })), res);
  assert.equal(res._status, 200);
  assert.equal(res._body.spam, true);
  assert.equal(calls.length, 0);
});

test('contact: submissions faster than 3 seconds are treated as spam', async () => {
  const { handler, calls } = setup({ RESEND_API_KEY: 'test' });
  const res = mockRes();
  await handler(req(valid({ started_at: NOW - 500 })), res);
  assert.equal(res._body.spam, true);
  assert.equal(calls.length, 0);
});

test('contact: returns 503 not_configured when RESEND_API_KEY is missing', async () => {
  const { handler, calls } = setup({});
  const res = mockRes();
  await handler(req(valid()), res);
  assert.equal(res._status, 503);
  assert.equal(res._body.error, 'not_configured');
  assert.equal(calls.length, 0);
});

test('contact: delivers through Resend with reply_to and escaped HTML', async () => {
  const { handler, calls } = setup({ RESEND_API_KEY: 'test', CONTACT_TO_EMAIL: 'inbox@example.com' });
  const res = mockRes();
  await handler(req(valid({ company: 'Acme <script>' })), res);
  assert.equal(res._status, 200);
  assert.equal(res._body.ok, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  const payload = JSON.parse(calls[0].opts.body);
  assert.deepEqual(payload.to, ['inbox@example.com']);
  assert.equal(payload.reply_to, 'ayesha@example.com');
  assert.ok(!payload.html.includes('<script>'));
});

test('contact: Turnstile is enforced when a secret is configured', async () => {
  __resetRateLimit();
  const calls = [];
  const fetchImpl = async (url, opts) => {
    calls.push(url);
    if (url.includes('turnstile')) return { ok: true, json: async () => ({ success: false }) };
    return { ok: true, status: 200 };
  };
  const handler = createHandler({ env: { RESEND_API_KEY: 'x', TURNSTILE_SECRET_KEY: 'y' }, fetchImpl, now: () => NOW });
  const noToken = mockRes();
  await handler(req(valid()), noToken);
  assert.equal(noToken._status, 403);
  const badToken = mockRes();
  await handler(req(valid({ turnstile_token: 'bad' }), '203.0.113.2'), badToken);
  assert.equal(badToken._status, 403);
  assert.ok(!calls.some((u) => u.includes('resend')));
});

test('contact: delivery failure returns 502', async () => {
  const { handler } = setup({ RESEND_API_KEY: 'x' }, async () => ({ ok: false, status: 500 }));
  const res = mockRes();
  await handler(req(valid()), res);
  assert.equal(res._status, 502);
});

test('contact: rate limits to 5 requests per IP per 15 minutes', async () => {
  const { handler } = setup({});
  for (let i = 0; i < 5; i++) {
    const r = mockRes();
    await handler(req(valid(), '198.51.100.7'), r);
    assert.notEqual(r._status, 429);
  }
  const blocked = mockRes();
  await handler(req(valid(), '198.51.100.7'), blocked);
  assert.equal(blocked._status, 429);
  assert.ok(Number(blocked._headers['Retry-After']) > 0);
  const other = mockRes();
  await handler(req(valid(), '198.51.100.8'), other);
  assert.notEqual(other._status, 429);
});

test('public dispatcher routes by endpoint and 404s unknown names', async () => {
  const { default: dispatch } = await import('../api/public.js');
  const unknown = mockRes();
  await dispatch({ method: 'POST', query: { endpoint: '__proto__' }, headers: {} }, unknown);
  assert.equal(unknown._status, 404);
  const viaUrl = mockRes();
  await dispatch({ method: 'GET', url: '/api/public?endpoint=contact', headers: {} }, viaUrl);
  assert.equal(viaUrl._status, 405);
  const brief = mockRes();
  await dispatch({ method: 'GET', query: { endpoint: 'packaging-brief' }, headers: {} }, brief);
  assert.equal(brief._status, 405);
});

test('contact: a visitor whose clock runs fast is not treated as spam', async () => {
  const { handler, calls } = setup({ RESEND_API_KEY: 'test' });
  const res = mockRes();
  await handler(req(valid({ started_at: NOW + 600_000, elapsed_ms: 45_000 })), res);
  assert.equal(res._body.ok, true);
  assert.equal(res._body.spam, undefined);
  assert.equal(calls.length, 1);
});

test('contact: a form filled in under 3 seconds is spam, whatever the clock says', async () => {
  const { handler, calls } = setup({ RESEND_API_KEY: 'test' });
  for (const elapsed_ms of [500, null, 'x']) {
    const res = mockRes();
    await handler(req(valid({ elapsed_ms, started_at: elapsed_ms === null ? undefined : NOW - 60_000 })), res);
    assert.equal(res._body.spam, true, String(elapsed_ms));
  }
  assert.equal(calls.length, 0);
});

test('contact: the WhatsApp number is optional, checked and included in the email', async () => {
  assert.deepEqual(validateEnquiry(valid()).errors, {});
  assert.deepEqual(validateEnquiry(valid({ phone: '+92 300 123-4567' })).errors, {});
  assert.ok(validateEnquiry(valid({ phone: 'call me' })).errors.phone);
  const { handler, calls } = setup({ RESEND_API_KEY: 'test' });
  await handler(req(valid({ phone: '0300 1234567' })), mockRes());
  assert.match(JSON.parse(calls[0].opts.body).text, /WhatsApp \/ phone: 0300 1234567/);
});
