import { sendJson, parseJsonBody } from '../_utils/auth.js';

/**
 * Public project-enquiry endpoint (Vercel Function).
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY        required for delivery  — https://resend.com API key
 *   CONTACT_TO_EMAIL      optional — inbox for enquiries (default: madebykhizar@gmail.com)
 *   CONTACT_FROM_EMAIL    optional — verified sender, e.g. "MBK Website <hello@madebykhizar.com>"
 *                         (default: Resend's onboarding sender, which only delivers to the
 *                         Resend account owner's address)
 *   TURNSTILE_SECRET_KEY  recommended — Cloudflare Turnstile secret. When set, every
 *                         submission must carry a valid token.
 *   PUBLIC_TURNSTILE_SITE_KEY (build-time, used by the page) — the matching site key.
 *
 * When RESEND_API_KEY is missing the endpoint answers 503 "not_configured" and the
 * page shows email/WhatsApp alternatives — it never pretends a message was sent.
 */

export const SERVICE_OPTIONS = [
  'brand-identity',
  'packaging-design',
  'website-design-development',
  'ecommerce-development',
  'seo',
  'video-production',
  'content-social-media',
  'not-sure',
];
/** Budget values from the form, with the words used in the email. */
const BUDGETS = {
  'pkr-under-50k': 'Under PKR 50,000',
  'pkr-50k-150k': 'PKR 50,000 to 150,000',
  'pkr-150k-400k': 'PKR 150,000 to 400,000',
  'pkr-400k-plus': 'PKR 400,000 or more',
  'usd-under-500': 'Under USD 500',
  'usd-500-1500': 'USD 500 to 1,500',
  'usd-1500-5000': 'USD 1,500 to 5,000',
  'usd-5000-plus': 'USD 5,000 or more',
  'not-sure': 'Not sure yet',
  // Earlier options, still accepted from pages that were open before the change.
  'under-1500': 'Under USD 1,500',
  '1500-5000': 'USD 1,500 to 5,000',
  '5000-15000': 'USD 5,000 to 15,000',
  '15000-plus': 'USD 15,000 or more',
};
export const BUDGET_OPTIONS = ['', ...Object.keys(BUDGETS)];
export const TIMELINE_OPTIONS = ['', 'asap', '1-3-months', '3-6-months', 'flexible'];

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;
const MIN_FILL_MS = 3000;
const hits = new Map();

export function __resetRateLimit() {
  hits.clear();
}

function rateLimited(ip, now = Date.now()) {
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_MAX) {
    hits.set(ip, list);
    return Math.ceil((list[0] + RATE_WINDOW_MS - now) / 1000);
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  }
  return 0;
}

const clean = (v, max) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '';

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton|protonmail|ymail)\./i;

export function validateEnquiry(body) {
  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200).toLowerCase(),
    company: clean(body.company, 160),
    phone: clean(body.phone, 30),
    website: clean(body.website, 200),
    service: clean(body.service, 60),
    message: clean(body.message, 4000),
    budget: clean(body.budget, 40),
    timeline: clean(body.timeline, 40),
  };
  const errors = {};
  if (data.name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.phone && !/^\+?[\d\s().-]{7,25}$/.test(data.phone)) errors.phone = 'Please enter a valid phone number, or leave it blank.';
  if (data.company.length < 2) errors.company = 'Please enter your company or brand name.';
  if (data.website && !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(data.website)) errors.website = 'Please enter a valid website address, or leave it blank.';
  if (!SERVICE_OPTIONS.includes(data.service)) errors.service = 'Please choose the service you need.';
  if (data.message.length < 20) errors.message = 'Please tell us a little more about the project (at least 20 characters).';
  if (!BUDGET_OPTIONS.includes(data.budget)) errors.budget = 'Please choose a budget range from the list.';
  if (!TIMELINE_OPTIONS.includes(data.timeline)) errors.timeline = 'Please choose a timeline from the list.';
  if ((data.message.match(/https?:\/\//g) || []).length > 3) errors.message = 'Please remove some links from your message.';
  return { data, errors, freeMail: FREE_MAIL.test(data.email) };
}

async function verifyTurnstile(token, ip, secret, fetchImpl) {
  if (!token) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip && ip !== 'unknown') form.set('remoteip', ip);
  try {
    const r = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const json = await r.json();
    return json.success === true;
  } catch {
    return false;
  }
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function buildEmail(d, meta) {
  const rows = [
    ['Name', d.name],
    ['Email', d.email],
    ['WhatsApp / phone', d.phone || '—'],
    ['Company / brand', d.company],
    ['Website', d.website || '—'],
    ['Service', d.service],
    ['Budget', BUDGETS[d.budget] || '—'],
    ['Timeline', d.timeline || '—'],
    ['Page', meta.page || '—'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nProject overview:\n${d.message}`;
  const html =
    `<h2 style="font-family:Georgia,serif">New project enquiry — ${esc(d.company)}</h2><table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
    rows.map(([k, v]) => `<tr><td style="color:#686155">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`).join('') +
    `</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(d.message)}</p>`;
  return { text, html };
}

export function createHandler({ env = process.env, fetchImpl = globalThis.fetch, now = () => Date.now() } = {}) {
  return async function handler(req, res) {
    if (req.method !== 'POST') {
      res.setHeader?.('Allow', 'POST');
      return sendJson(res, 405, { ok: false, error: 'method_not_allowed' });
    }

    const ip = String(req.headers?.['x-forwarded-for'] || req.headers?.['x-real-ip'] || 'unknown').split(',')[0].trim();
    const retry = rateLimited(ip, now());
    if (retry) {
      res.setHeader?.('Retry-After', String(retry));
      return sendJson(res, 429, { ok: false, error: 'rate_limited', message: 'Too many submissions. Please try again later or email us directly.' });
    }

    let body;
    try {
      body = await parseJsonBody(req);
    } catch {
      return sendJson(res, 400, { ok: false, error: 'invalid_json' });
    }
    if (!body || typeof body !== 'object') return sendJson(res, 400, { ok: false, error: 'invalid_body' });

    // Spam traps: hidden honeypot field and a minimum time-to-fill.
    // The page sends how long the form was open. `started_at` is only for pages loaded before
    // that existed: a visitor whose clock runs fast would look like a bot and lose the enquiry.
    const elapsed = Number(body.elapsed_ms ?? now() - Number(body.started_at));
    const tooFast = !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS;
    if (clean(body.fax, 100) || tooFast) {
      // Pretend success so bots learn nothing; nothing is sent.
      return sendJson(res, 200, { ok: true, spam: true });
    }

    const { data, errors } = validateEnquiry(body);
    if (Object.keys(errors).length) return sendJson(res, 422, { ok: false, error: 'validation', fields: errors });

    if (env.TURNSTILE_SECRET_KEY) {
      const ok = await verifyTurnstile(clean(body.turnstile_token, 4096), ip, env.TURNSTILE_SECRET_KEY, fetchImpl);
      if (!ok) return sendJson(res, 403, { ok: false, error: 'verification_failed', message: 'Spam check failed. Please refresh the page and try again.' });
    }

    if (!env.RESEND_API_KEY) {
      return sendJson(res, 503, { ok: false, error: 'not_configured', message: 'Online enquiries are not connected yet.' });
    }

    const to = env.CONTACT_TO_EMAIL || 'madebykhizar@gmail.com';
    const from = env.CONTACT_FROM_EMAIL || 'MBK Website <onboarding@resend.dev>';
    const { text, html } = buildEmail(data, { page: clean(body.page, 200) });
    try {
      const r = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: data.email,
          subject: `New enquiry: ${data.company} — ${data.service}`,
          text,
          html,
        }),
      });
      if (!r.ok) throw new Error(`delivery_${r.status}`);
    } catch {
      return sendJson(res, 502, { ok: false, error: 'delivery_failed', message: 'We could not send your message right now.' });
    }
    return sendJson(res, 200, { ok: true });
  };
}

export default createHandler();
