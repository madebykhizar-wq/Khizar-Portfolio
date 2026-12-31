import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/_handlers/assistant.js';
import { SERVICES, answer, contactLink, detectLang, namesPrice, nextQuestion, whatsappLink } from '../src/lib/assistant/brain.js';

const res = () => ({ code: 0, headers: {}, body: null, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } });
const call = async (over = {}) => {
  const r = res();
  await handler({ method: 'POST', headers: { 'x-forwarded-for': over.ip || '10.0.0.1' }, body: over.body ?? { messages: [{ role: 'user', text: 'Do you design packaging?' }] }, ...over.req }, r);
  return r;
};
/** Run with a fake key and a stubbed model. */
async function withModel(fake, fn) {
  const real = globalThis.fetch;
  process.env.GEMINI_API_KEY = 'test-key';
  globalThis.fetch = fake;
  try { return await fn(); } finally { globalThis.fetch = real; delete process.env.GEMINI_API_KEY; }
}
const model = (text, finishReason = 'STOP') => async () => ({ ok: true, status: 200, json: async () => ({ candidates: [{ finishReason, content: { parts: [{ text }] } }] }) });

test('replies follow the visitor’s language', () => {
  assert.equal(detectLang('How much for a logo?'), 'en');
  assert.equal(detectLang('پیکجنگ کتنے کی ہے؟'), 'ur');
  assert.equal(detectLang('packaging ka kitna lagta hai'), 'ru');
  assert.equal(detectLang('ok', 'ru'), 'ru');
  assert.equal(detectLang('hello', 'ur'), 'en');
});

test('questions reach the right topic in all three languages', () => {
  const cases = [
    ['How much does packaging cost?', 'price', 'packaging'], ['logo ke kitne paise lagte hain', 'price', 'identity'], ['ویب سائٹ کی قیمت کیا ہے؟', 'price', 'website'],
    ['پیکجنگ کا ریٹ کیا ہے؟', 'price', 'packaging'], ['How long does it take?', 'time'], ['کتنے دن لگیں گے؟', 'time'], ['kitna time lagta hai', 'time'],
    ['Do you design packaging?', 'service', 'packaging'], ['کیا آپ پیکجنگ بناتے ہیں؟', 'service', 'packaging'], ['Kya aap Shopify store banate hain', 'service', 'shop'],
    ['فیس بک پیج سنبھالتے ہیں؟', 'service', 'social'], ['Can I see your work?', 'work'], ['آپ کا دفتر کہاں ہے؟', 'where'], ['What is your WhatsApp number?', 'contact'],
    ['Are you a real person or a bot?', 'human'], ['Do I pay an advance?', 'payment'], ['What services do you offer?', 'services'], ['شکریہ', 'thanks'], ['salam', 'hello'],
    ['What is the capital of France?', 'unknown'],
  ];
  for (const [q, id, service] of cases) {
    const a = answer(q, detectLang(q));
    assert.equal(a.id, id, `${q} → ${a.id}`);
    if (service) assert.equal(a.service, service, q);
  }
});

test('built-in answers never name an amount of money', () => {
  for (const lang of ['en', 'ur', 'ru'])
    for (const s of ['packaging', 'logo', 'website', 'shopify', 'social', 'video', 'seo', 'price', 'packaging price', 'advance', 'refund', 'monthly', 'xyz'])
      assert.equal(namesPrice(answer(s, lang).text), false, `${lang} ${s}: ${answer(s, lang).text}`);
  for (const s of ['It is $500', 'Rs 20,000', '20000 PKR', '۲۰ ہزار روپے', '50 hazar', 'صرف 15000 روپے', '25k']) assert.equal(namesPrice(s), true, s);
  assert.equal(namesPrice('450+ product SKUs in 3 to 6 weeks'), false);
});

test('the guided brief ends in a filled-in WhatsApp message', () => {
  for (const service of [...Object.keys(SERVICES), 'unsure']) {
    const brief = {};
    const seen = [];
    for (let q = nextQuestion(brief); q; q = nextQuestion(brief)) {
      assert.ok(q.q.en && q.q.ur && q.q.ru);
      seen.push(q.key);
      brief[q.key] = q.key === 'service' ? service : q.o[0]?.en || 'We make chips';
    }
    assert.deepEqual(seen, ['service', 'scope', 'when', 'budget']);
    const text = decodeURIComponent(whatsappLink(brief).split('text=')[1]);
    assert.match(text, /Service: .+\nDetails: .+\nTiming: As soon as possible\nBudget: /);
  }
  assert.equal(contactLink({ service: 'packaging' }), '/contact?service=packaging-design');
  assert.equal(contactLink({ service: 'unsure' }), '/contact?service=not-sure');
});

test('assistant endpoint: POST only, and quietly off without a key', async () => {
  delete process.env.GEMINI_API_KEY;
  assert.equal((await call({ req: { method: 'GET' } })).code, 405);
  const r = await call();
  assert.equal(r.code, 200);
  assert.deepEqual(r.body, { live: false, reply: null });
});

test('assistant endpoint: passes a good reply on and hides the key from the URL', async () => {
  let sent;
  await withModel(async (url, o) => { sent = { url, o }; return model('جی، پیکجنگ **بناتے** ہیں۔')(); }, async () => {
    const r = await call({ ip: '10.0.0.2' });
    assert.equal(r.body.reply, 'جی، پیکجنگ بناتے ہیں۔');
    assert.ok(!sent.url.includes('test-key'));
    assert.equal(JSON.parse(sent.o.body).contents.at(-1).role, 'user');
  });
});

test('assistant endpoint: invented prices, cut-off replies and errors fall back', async () => {
  await withModel(model('A logo costs $200.'), async () => assert.equal((await call({ ip: '10.0.0.3' })).body.reply, null));
  await withModel(model('Packaging is', 'MAX_TOKENS'), async () => assert.equal((await call({ ip: '10.0.0.4' })).body.reply, null));
  await withModel(async () => ({ ok: false, status: 500 }), async () => assert.equal((await call({ ip: '10.0.0.5' })).body.reply, null));
  await withModel(async () => { throw new Error('down'); }, async () => assert.equal((await call({ ip: '10.0.0.6' })).body.reply, null));
});

test('assistant endpoint: a busy model hands over to the next, a refused key does not', async () => {
  const fail = (status) => ({ ok: false, status, json: async () => ({ error: { status: 'X', message: 'no' } }) });
  let calls = 0;
  await withModel(async (...a) => (++calls === 1 ? fail(429) : model('Yes, we design packaging.')(...a)), async () =>
    assert.equal((await call({ ip: '10.0.0.7' })).body.reply, 'Yes, we design packaging.'));
  assert.equal(calls, 2);
  calls = 0;
  await withModel(async () => { calls++; return fail(403); }, async () => assert.equal((await call({ ip: '10.0.0.8' })).body.reply, null));
  assert.equal(calls, 1);
});

test('assistant endpoint: a reply with letters from another alphabet is not shown', async () => {
  let calls = 0;
  await withModel(async (...a) => model(++calls === 1 ? 'می\u0c21\u0c4d بائے خضر' : 'جی ہاں، ہم پیکجنگ بناتے ہیں۔')(...a), async () =>
    assert.equal((await call({ ip: '10.0.0.9' })).body.reply, 'جی ہاں، ہم پیکجنگ بناتے ہیں۔'));
  assert.equal(calls, 2);
});

test('assistant endpoint: rejects empty questions and limits each visitor', async () => {
  await withModel(model('Hello.'), async () => {
    assert.equal((await call({ ip: '10.0.0.7', body: { messages: [] } })).code, 400);
    assert.equal((await call({ ip: '10.0.0.7', body: { messages: 'x' } })).code, 400);
    let last;
    for (let i = 0; i < 16; i++) last = await call({ ip: '10.0.0.8' });
    assert.equal(last.code, 429);
  });
});
