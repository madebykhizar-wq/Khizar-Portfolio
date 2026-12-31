/**
 * Hira, the website assistant: what she knows and how she answers.
 *
 * Plain JS with no DOM, so the browser panel, the live-AI endpoint
 * (api/_handlers/assistant.js) and the tests all share this one file.
 *
 * Every fact here is already published on the site. There are no prices on
 * the site, so she never states one: fees come in a written proposal.
 * Languages: en, ur (Urdu script) and ru (Roman Urdu).
 *
 * @typedef {'en'|'ur'|'ru'} Lang
 * @typedef {Record<Lang, string>} Text
 */

const WA = 'https://wa.me/923420255825';

/** Facts for the live-AI prompt. */
export const FACTS = `
STUDIO: Made By Khizar (MBK), a founder-led creative studio in Gujranwala, Punjab, Pakistan. Khizar Hayat, founder and creative director, leads every project himself. Works with clients in Pakistan, UAE, Saudi Arabia, UK, US and Europe, remotely.
EXPERIENCE: 450+ product SKUs designed as in-house designer at a food manufacturer in Gujranwala; 5+ years in design.
SERVICES: packaging design and FMCG ranges; brand strategy, logo and identity; websites; e-commerce stores; SEO; product, factory and corporate video, photography and reels; content and social media management.
WAYS TO WORK: Project (fixed quote for an agreed scope, typically 3-12 weeks). Monthly partnership (fixed monthly retainer, minimum 3 months). Full transformation (brand, website and growth, typically 3-6 months, phased proposal).
TIMING: a focused brand identity typically runs 3-6 weeks. Exact schedule is in the proposal.
PRICING: no prices are published. The fee depends on scope, for example the number of products, pages or posts. Khizar gives a written quote after a short brief. Payment terms and revision rounds are written in the proposal.
PROCESS: 1 send a brief, 2 Khizar replies personally, usually within one working day, 3 a 30-45 minute discovery call, 4 a written proposal with scope, timeline and fee, before any work starts.
PACKAGING: print-ready artwork on the printer's own die-lines, colour and finish specs, mock-ups, support during proofing. MBK lays out the legal text the client supplies; final regulatory approval comes from the client's compliance team or authority.
FILES: identity projects include organised master files (AI, SVG, PDF, PNG).
E-COMMERCE: Shopify suits most product brands; WooCommerce or custom builds for specific needs.
SEO: no one can guarantee rankings.
ADS: MBK makes ad creative; media buying is handled with specialist partners and quoted separately.
CONTACT: WhatsApp +92 342 0255825, email madebykhizar@gmail.com, contact form at /contact, 30-minute call at calendly.com/khizarhayat/30min, work at /work, packaging at /work/packaging, full portfolio at /portfolio.
`.trim();

/** @type {Record<string, { slug: string, name: Text }>} */
export const SERVICES = {
  packaging: { slug: 'packaging-design', name: { en: 'Packaging design', ur: 'پیکجنگ ڈیزائن', ru: 'Packaging design' } },
  identity: { slug: 'brand-identity', name: { en: 'Logo & brand identity', ur: 'لوگو اور برانڈ شناخت', ru: 'Logo aur brand identity' } },
  website: { slug: 'website-design-development', name: { en: 'Website', ur: 'ویب سائٹ', ru: 'Website' } },
  shop: { slug: 'ecommerce-development', name: { en: 'Online store', ur: 'آن لائن اسٹور', ru: 'Online store' } },
  social: { slug: 'content-social-media', name: { en: 'Social media', ur: 'سوشل میڈیا', ru: 'Social media' } },
  video: { slug: 'video-production', name: { en: 'Video & reels', ur: 'ویڈیو اور ریلز', ru: 'Video aur reels' } },
  seo: { slug: 'seo', name: { en: 'SEO', ur: 'ایس ای او', ru: 'SEO' } },
};

/** @type {Record<string, Text>} */
export const UI = {
  hello: {
    en: 'Hi, I’m Hira, MBK’s virtual assistant. Ask me about services, pricing or timing, or pick one:',
    ur: 'السلام علیکم! میں حرا ہوں، MBK کی ورچوئل اسسٹنٹ۔ سروسز، قیمت یا وقت کے بارے میں پوچھیں، یا نیچے سے چن لیں:',
    ru: 'Assalam o alaikum! Main Hira hoon, MBK ki virtual assistant. Services, price ya time ke baare mein poochein, ya neeche se chun lein:',
  },
  start: { en: 'Start a project', ur: 'پروجیکٹ شروع کریں', ru: 'Project shuru karein' },
  price: { en: 'Pricing', ur: 'قیمت', ru: 'Price' },
  services: { en: 'Services', ur: 'سروسز', ru: 'Services' },
  work: { en: 'See the work', ur: 'کام دیکھیں', ru: 'Kaam dekhein' },
  portfolio: { en: 'Full portfolio', ur: 'مکمل پورٹ فولیو', ru: 'Mukammal portfolio' },
  refund: { en: 'Refund policy', ur: 'ریفنڈ پالیسی', ru: 'Refund policy' },
  pack: { en: 'Packaging work', ur: 'پیکجنگ کا کام', ru: 'Packaging ka kaam' },
  whatsapp: { en: 'WhatsApp Khizar', ur: 'واٹس ایپ پر بات کریں', ru: 'WhatsApp par baat karein' },
  call: { en: 'Book a call', ur: 'کال بک کریں', ru: 'Call book karein' },
  form: { en: 'Use the form', ur: 'فارم سے بھیجیں', ru: 'Form se bhejein' },
  send: { en: 'Send on WhatsApp', ur: 'واٹس ایپ پر بھیجیں', ru: 'WhatsApp par bhejein' },
  again: { en: 'Start over', ur: 'دوبارہ شروع کریں', ru: 'Dobara shuru karein' },
  placeholder: { en: 'Type a question', ur: 'اپنا سوال لکھیں', ru: 'Apna sawal likhein' },
  note: { en: 'Automated answers. Quotes come from Khizar.', ur: 'یہ خودکار جواب ہیں۔ قیمت خضر خود بتاتے ہیں۔', ru: 'Ye automatic jawab hain. Quote Khizar khud dete hain.' },
  done: {
    en: 'Thanks, that’s all I need. Send it to Khizar and he’ll reply personally, usually within one working day:',
    ur: 'شکریہ، بس اتنا کافی ہے۔ یہ خضر کو بھیج دیں، وہ خود جواب دیں گے، عموماً ایک ورکنگ ڈے میں:',
    ru: 'Shukriya, bas itna kaafi hai. Ye Khizar ko bhej dein, woh khud jawab denge, aam tor par ek working day mein:',
  },
};

/** Guided questions after the service is known. `en` values go into the WhatsApp message. */
const opt = (en, ur, ru) => ({ en, ur, ru });
const SCOPE = {
  packaging: { q: opt('How many products or flavours need packaging?', 'کتنی پروڈکٹس یا فلیورز کی پیکجنگ چاہیے؟', 'Kitni products ya flavours ki packaging chahiye?'), o: [opt('One', 'ایک', 'Ek'), opt('2 to 5', '2 سے 5', '2 se 5'), opt('6 or more', '6 یا زیادہ', '6 ya zyada')] },
  identity: { q: opt('Is this a new brand or a refresh?', 'نیا برانڈ ہے یا پرانے کو بہتر کرنا ہے؟', 'Naya brand hai ya purane ko behtar karna hai?'), o: [opt('New brand', 'نیا برانڈ', 'Naya brand'), opt('Refresh an existing one', 'پرانے کو بہتر کرنا', 'Purane ko behtar karna'), opt('Logo only', 'صرف لوگو', 'Sirf logo')] },
  website: { q: opt('What kind of website?', 'کیسی ویب سائٹ چاہیے؟', 'Kaisi website chahiye?'), o: [opt('New website', 'نئی ویب سائٹ', 'Nayi website'), opt('Redesign', 'پرانی کا نیا ڈیزائن', 'Purani ka naya design'), opt('One landing page', 'ایک لینڈنگ پیج', 'Ek landing page')] },
  shop: { q: opt('Roughly how many products will you sell?', 'تقریباً کتنی پروڈکٹس بیچنی ہیں؟', 'Taqreeban kitni products bechni hain?'), o: [opt('Under 20', '20 سے کم', '20 se kam'), opt('20 to 100', '20 سے 100', '20 se 100'), opt('Over 100', '100 سے زیادہ', '100 se zyada')] },
  social: { q: opt('What do you need?', 'کیا چاہیے؟', 'Kya chahiye?'), o: [opt('Monthly management', 'ہر مہینے کا مکمل کام', 'Har mahine ka mukammal kaam'), opt('Post designs only', 'صرف پوسٹ ڈیزائن', 'Sirf post designs'), opt('One campaign', 'ایک کمپین', 'Ek campaign')] },
  video: { q: opt('What should we make?', 'کیا بنانا ہے؟', 'Kya banana hai?'), o: [opt('Product video', 'پروڈکٹ ویڈیو', 'Product video'), opt('Factory or company film', 'فیکٹری یا کمپنی ویڈیو', 'Factory ya company video'), opt('Reels', 'ریلز', 'Reels')] },
  seo: { q: opt('Do you already have a website?', 'کیا آپ کی ویب سائٹ پہلے سے ہے؟', 'Kya aap ki website pehle se hai?'), o: [opt('Yes', 'جی ہاں', 'Ji haan'), opt('No, not yet', 'ابھی نہیں', 'Abhi nahi')] },
};
const WHEN = { q: opt('When do you need it?', 'کب تک چاہیے؟', 'Kab tak chahiye?'), o: [opt('As soon as possible', 'جلد از جلد', 'Jald az jald'), opt('In 1 to 3 months', '1 سے 3 مہینے میں', '1 se 3 mahine mein'), opt('Flexible', 'کوئی جلدی نہیں', 'Koi jaldi nahi')] };
const BUDGET = { q: opt('Do you have a budget in mind? Type it, or skip.', 'کوئی بجٹ ذہن میں ہے؟ لکھ دیں، یا چھوڑ دیں۔', 'Koi budget zehan mein hai? Likh dein, ya chhor dein.'), o: [opt('Not sure, advise me', 'اندازہ نہیں، مشورہ دیں', 'Andaza nahi, mashwara dein'), opt('Skip', 'چھوڑ دیں', 'Chhor dein')] };
const WHICH = { q: opt('What do you need?', 'آپ کو کیا چاہیے؟', 'Aap ko kya chahiye?') };

const STEPS = ['service', 'scope', 'when', 'budget'];

/**
 * The next guided question, or null when the brief is complete.
 * @param {Record<string, any>} brief
 * @returns {{ key: string, q: Text, o: Array<Text & { value?: string }> } | null}
 */
export function nextQuestion(brief) {
  const key = STEPS.find((s) => !brief[s]);
  if (key === 'service') {
    return { key, q: WHICH.q, o: [...Object.entries(SERVICES).map(([value, s]) => ({ ...s.name, value })), { ...opt('Not sure yet', 'ابھی طے نہیں', 'Abhi tay nahi'), value: 'unsure' }] };
  }
  if (key === 'scope') {
    const s = SCOPE[brief.service];
    return s ? { key, ...s } : { key, q: opt('Tell me in a line what your business does.', 'ایک لائن میں بتائیں آپ کا کاروبار کیا ہے۔', 'Ek line mein batayein aap ka karobar kya hai.'), o: [] };
  }
  if (key === 'when') return { key, ...WHEN };
  if (key === 'budget') return { key, ...BUDGET };
  return null;
}

/** WhatsApp link with the visitor's answers filled in, so nobody asks twice. @param {Record<string, any>} brief */
export function whatsappLink(brief = {}) {
  const lines = ['Hi Khizar, I would like to discuss a project.'];
  if (brief.service) lines.push(`Service: ${SERVICES[brief.service]?.name.en || 'Not sure yet'}`);
  if (brief.scope) lines.push(`Details: ${brief.scope}`);
  if (brief.when) lines.push(`Timing: ${brief.when}`);
  if (brief.budget && brief.budget !== 'Skip') lines.push(`Budget: ${brief.budget}`);
  return `${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/** @param {Record<string, any>} brief */
export const contactLink = (brief = {}) => `/contact?service=${SERVICES[brief.service]?.slug || 'not-sure'}`;

/* ------------------------------------------------------------------ */

const ROMAN = new Set('hai hain hy hein ka ki ke ko mujhe mujhy mjhe mujy kya kia kitna kitne kitni kitny paise paisy chahiye chahye chahie chaiye chaye chahiay karna karwana karwani banwana banwani banana banani bana banate banaty aap ap apka aapka mera meri mere main hoon hun ho kab kaise kaisy kese kahan kidhar kr kar karte karty karta krte krty krna nahi nahin acha theek shukriya salam assalam alaikum bhai aur orr mein lagta lagega lagenge lagy gay ga gi sakta sakte sakty raha rahi wala bata batao batayein dein lein kaam kam se tak'.split(' '));

/** @param {string} text @param {Lang} [fallback] @returns {Lang} */
export function detectLang(text, fallback = 'en') {
  if (/[\u0600-\u06FF]/.test(text)) return 'ur';
  const words = text.toLowerCase().match(/[a-z']+/g) || [];
  if (!words.length) return fallback;
  const hits = words.filter((w) => ROMAN.has(w)).length;
  if (hits >= 2 || (hits === 1 && words.length <= 3)) return 'ru';
  // One loose word ("ok", "logo") says nothing about the language: keep the current one.
  return words.length <= 1 && !/^(hi|hello|hey|price|pricing|services|thanks)$/.test(words[0]) ? fallback : 'en';
}

/** Which service a message is about. @type {Array<[string, RegExp]>} */
const SERVICE_WORDS = [
  ['packaging', /\b(packag\w*|pack|packs|packet|pouch\w*|label\w*|carton\w*|wrapper\w*|die-?lines?|sku\w*|box(es)?)\b|پیک|لیبل|ڈبہ|ڈبے|ڈبّ|کارٹن|پاؤچ|ریپر/i],
  ['shop', /\b(e-?commerce|shopify|woocommerce|online (store|shop)|store)\b|آن لائن (اسٹور|سٹور|دکان|شاپ)|ای کامرس|شاپیفائی/i],
  ['website', /\b(web|website\w*|site|landing page|webpage)\b|ویب|سائٹ|لینڈنگ/i],
  ['seo', /\b(seo|google|rank\w*|search engine)\b|ایس ای او|گوگل|رینک/i],
  ['video', /\b(video\w*|reel\w*|film\w*|shoot\w*|photo\w*|editing|animation)\b|ویڈیو|ریل|شوٹ|فوٹو|تصویر/i],
  ['social', /\b(social|instagram|insta|facebook|tiktok|posts?|content|marketing|ads?|campaign\w*)\b|سوشل|انسٹا|فیس بک|ٹک ٹاک|پوسٹ|مارکیٹنگ|اشتہار|کانٹینٹ/i],
  ['identity', /\b(logo\w*|brand\w*|identity|rebrand\w*|guidelines?|stationery|business cards?)\b|لوگو|برانڈ|شناخت|وزٹنگ کارڈ/i],
];
/** @param {string} text */
export const serviceIn = (text) => SERVICE_WORDS.find(([, re]) => re.test(text))?.[0] || null;

const ABOUT = {
  packaging: opt('Yes, packaging is Khizar’s strongest field: 450+ product SKUs designed inside a food manufacturer. You get print-ready artwork on your printer’s die-lines, plus mock-ups.', 'جی، پیکجنگ خضر کا سب سے مضبوط شعبہ ہے: ایک فوڈ کمپنی میں 450 سے زیادہ پروڈکٹس کی پیکجنگ بنا چکے ہیں۔ آپ کو پرنٹر کی ڈائی لائن پر پرنٹ کے لیے تیار فائل اور موک اپ ملتے ہیں۔', 'Ji, packaging Khizar ka sab se mazboot field hai: ek food company mein 450 se zyada products ki packaging bana chuke hain. Aap ko printer ki die-line par print-ready file aur mock-ups milte hain.'),
  identity: opt('Yes. Logo, colours, typography, templates and brand guidelines, with organised master files (AI, SVG, PDF, PNG). A focused identity typically takes 3 to 6 weeks.', 'جی۔ لوگو، رنگ، ٹائپوگرافی، ٹیمپلیٹس اور برانڈ گائیڈ لائن، ساتھ اصل فائلیں (AI, SVG, PDF, PNG)۔ عموماً 3 سے 6 ہفتے لگتے ہیں۔', 'Ji. Logo, colours, typography, templates aur brand guidelines, saath master files (AI, SVG, PDF, PNG). Aam tor par 3 se 6 hafte lagte hain.'),
  website: opt('Yes. Fast, mobile-friendly company websites, landing pages and redesigns, with SEO basics, contact forms and training so you can update it yourself.', 'جی۔ تیز اور موبائل پر بہترین چلنے والی ویب سائٹس، لینڈنگ پیج اور پرانی سائٹ کا نیا ڈیزائن، ساتھ SEO کی بنیاد اور ٹریننگ تاکہ آپ خود بھی اپڈیٹ کر سکیں۔', 'Ji. Tez aur mobile-friendly websites, landing pages aur redesign, saath SEO ki bunyaad aur training taa-ke aap khud bhi update kar sakein.'),
  shop: opt('Yes. Shopify suits most product brands; WooCommerce or a custom build suits specific needs. Local payment gateways can be added where the platform supports them.', 'جی۔ زیادہ تر برانڈز کے لیے Shopify بہتر ہے؛ خاص ضرورت ہو تو WooCommerce یا کسٹم۔ جہاں پلیٹ فارم اجازت دے، لوکل پیمنٹ بھی لگ جاتی ہے۔', 'Ji. Zyada tar brands ke liye Shopify behtar hai; khaas zaroorat ho to WooCommerce ya custom. Jahan platform support kare, local payment bhi lag jati hai.'),
  social: opt('Yes. Content plan, post designs, reels and page management. Monthly work runs as a partnership with a minimum of 3 months.', 'جی۔ کانٹینٹ پلان، پوسٹ ڈیزائن، ریلز اور پیج مینجمنٹ۔ ماہانہ کام کم از کم 3 مہینے کی پارٹنرشپ پر ہوتا ہے۔', 'Ji. Content plan, post designs, reels aur page management. Monthly kaam kam az kam 3 mahine ki partnership par hota hai.'),
  video: opt('Yes. Product, factory and company videos, photography and short reels. Khizar leads direction and editing, with specialist crews when a shoot needs them.', 'جی۔ پروڈکٹ، فیکٹری اور کمپنی ویڈیوز، فوٹوگرافی اور ریلز۔ ڈائریکشن اور ایڈیٹنگ خضر خود کرتے ہیں، ضرورت ہو تو ماہر کیمرہ ٹیم ساتھ ہوتی ہے۔', 'Ji. Product, factory aur company videos, photography aur reels. Direction aur editing Khizar khud karte hain, zaroorat ho to maahir camera team saath hoti hai.'),
  seo: opt('Yes: technical, on-page, local and international SEO. Honest note: no one can guarantee first-page rankings, and content usually takes several months to show results.', 'جی: ٹیکنیکل، آن پیج، لوکل اور انٹرنیشنل SEO۔ سچی بات یہ ہے کہ پہلے صفحے کی گارنٹی کوئی نہیں دے سکتا، اور نتیجہ آنے میں عموماً چند مہینے لگتے ہیں۔', 'Ji: technical, on-page, local aur international SEO. Sachi baat ye hai ke first page ki guarantee koi nahi de sakta, aur nateeja aane mein aam tor par chand mahine lagte hain.'),
};
const COST = {
  packaging: opt('the number of products and pack types', 'پروڈکٹس اور پیک کی تعداد', 'products aur pack ki tadaad'),
  identity: opt('whether you need a logo or the full system', 'صرف لوگو چاہیے یا مکمل شناخت', 'sirf logo chahiye ya mukammal identity'),
  website: opt('the number of pages and features', 'صفحات اور فیچرز', 'pages aur features'),
  shop: opt('the number of products and features', 'پروڈکٹس اور فیچرز', 'products aur features'),
  social: opt('how many posts and reels you need each month', 'ہر مہینے کتنی پوسٹس اور ریلز چاہییں', 'har mahine kitni posts aur reels chahiye'),
  video: opt('the shoot, length and number of videos', 'شوٹ، دورانیہ اور ویڈیوز کی تعداد', 'shoot, duration aur videos ki tadaad'),
  seo: opt('your market and the size of the website', 'آپ کی مارکیٹ اور ویب سائٹ کا سائز', 'aap ki market aur website ka size'),
  any: opt('the scope of the work', 'کام کی تفصیل', 'kaam ki tafseel'),
};
/** @param {string|null} s @returns {Text} */
const priceText = (s) => {
  const c = COST[s || 'any'];
  return {
    en: `The fee depends on ${c.en}, so there is no fixed price list. Khizar sends a fixed written quote before any work starts. Answer a few quick questions and I’ll prepare it for him:`,
    ur: `قیمت کا انحصار اس پر ہے: ${c.ur}۔ اس لیے فکس ریٹ لسٹ نہیں ہے۔ کام شروع ہونے سے پہلے خضر تحریری قیمت دیتے ہیں۔ چند چھوٹے سوالوں کے جواب دیں، میں ان کے لیے تیار کر دیتی ہوں:`,
    ru: `Price is baat par hai: ${c.ru}. Is liye fixed rate list nahi hai. Kaam shuru hone se pehle Khizar likhit quote dete hain. Chand chhote sawalon ke jawab dein, main un ke liye tayyar kar deti hoon:`,
  };
};

/**
 * General topics, most specific first. `chips` are UI keys shown under the answer.
 * @type {Array<{ id: string, re: RegExp, a: Text, chips: string[] }>}
 */
const TOPICS = [
  { id: 'human', re: /\b(are you (a )?(human|real|robot|bot|ai)|robot|chat ?bot)\b|روبوٹ|(اصلی|انسان) (ہو|ہیں)/i, chips: ['start', 'whatsapp'], a: opt('I’m a virtual assistant, not a person. For a real conversation, message Khizar on WhatsApp; he replies himself.', 'میں ورچوئل اسسٹنٹ ہوں، انسان نہیں۔ اصل بات چیت کے لیے خضر کو واٹس ایپ کریں، وہ خود جواب دیتے ہیں۔', 'Main virtual assistant hoon, insaan nahi. Asal baat cheet ke liye Khizar ko WhatsApp karein, woh khud jawab dete hain.') },
  { id: 'refund', re: /\b(refund\w*|money back)\b|ریفنڈ|پیسے واپس/i, chips: ['refund', 'whatsapp'], a: opt('Payment and cancellation terms are written in your proposal before work starts. The general policy is on the refund page.', 'ادائیگی اور منسوخی کی شرائط کام سے پہلے تحریری پروپوزل میں ہوتی ہیں۔ عام پالیسی ریفنڈ والے صفحے پر ہے۔', 'Payment aur cancel karne ki sharaait kaam se pehle likhit proposal mein hoti hain. Aam policy refund wale page par hai.') },
  { id: 'payment', re: /\b(advance|deposit|installments?|instalments?|pay|payments?|paying)\b|ایڈوانس|ادائیگی|قسط|پیمنٹ/i, chips: ['start', 'whatsapp'], a: opt('Payment stages are agreed in the written proposal, before work starts. Khizar can confirm what suits your project.', 'ادائیگی کے مراحل کام سے پہلے تحریری پروپوزل میں طے ہوتے ہیں۔ آپ کے پروجیکٹ کے لیے خضر خود بتا دیں گے۔', 'Payment ke stages kaam se pehle likhit proposal mein tay hote hain. Aap ke project ke liye Khizar khud bata denge.') },
  { id: 'revisions', re: /\b(revisions?|changes|corrections?)\b|تبدیلی|ریویژن|درستگی/i, chips: ['start', 'whatsapp'], a: opt('Yes, revisions are part of the process. The number of rounds is written in your proposal.', 'جی، تبدیلیاں کام کا حصہ ہیں۔ کتنی بار ہوں گی، یہ پروپوزل میں لکھا ہوتا ہے۔', 'Ji, revisions kaam ka hissa hain. Kitni baar hongi, ye proposal mein likha hota hai.') },
  { id: 'files', re: /\b(source|master|editable|ai|psd|vector) files?\b|(اصل|اوپن|سورس) فائل/i, chips: ['start', 'whatsapp'], a: opt('Identity projects include organised master files: AI, SVG, PDF and PNG. Packaging comes as print-ready artwork.', 'برانڈ شناخت میں اصل فائلیں ملتی ہیں: AI, SVG, PDF اور PNG۔ پیکجنگ پرنٹ کے لیے تیار فائل میں ملتی ہے۔', 'Brand identity mein master files milti hain: AI, SVG, PDF aur PNG. Packaging print-ready file mein milti hai.') },
  { id: 'time', re: /\b(how long|timeline|turnaround|deadline|delivery|urgent|days?|weeks?|kitne din|kitna time|kitna waqt|kab tak|jaldi)\b|کتنے دن|کتنا وقت|کتنا ٹائم|کب تک|جلدی|ہفتے|ارجنٹ/i, chips: ['start', 'whatsapp'], a: opt('Most projects take 3 to 12 weeks; a focused brand identity takes about 3 to 6. If yours is urgent, tell Khizar the date and he’ll say honestly if it is possible.', 'زیادہ تر پروجیکٹ 3 سے 12 ہفتے لیتے ہیں؛ برانڈ شناخت تقریباً 3 سے 6 ہفتے۔ جلدی ہو تو خضر کو تاریخ بتائیں، وہ سچ بتا دیں گے کہ ممکن ہے یا نہیں۔', 'Zyada tar projects 3 se 12 hafte lete hain; brand identity taqreeban 3 se 6 hafte. Jaldi ho to Khizar ko date batayein, woh sach bata denge ke mumkin hai ya nahi.') },
  { id: 'process', re: /\b(process|how (do|does) (you|it|this) work|steps?|how to start|tareeqa|tariqa|kaise (shuru|kaam|karte))\b|طریقہ|کیسے (شروع|کام|کرتے)|پراسیس/i, chips: ['start', 'call'], a: opt('Four steps: you send a short brief, Khizar replies, you have a 30–45 minute call, then you get a written proposal with scope, timeline and fee.', 'چار قدم: آپ مختصر تفصیل بھیجتے ہیں، خضر جواب دیتے ہیں، 30 سے 45 منٹ کی کال ہوتی ہے، پھر تحریری پروپوزل ملتا ہے جس میں کام، وقت اور قیمت لکھی ہوتی ہے۔', 'Chaar qadam: aap mukhtasar brief bhejte hain, Khizar jawab dete hain, 30 se 45 minute ki call hoti hai, phir likhit proposal milta hai jis mein kaam, time aur price likhi hoti hai.') },
  { id: 'price', re: /\b(prices?|pricing|costs?|rates?|charges?|fees?|quotes?|budget|how much|packages?|kitne ka|kitne ki|kitne paise|kitny paisy|kitna kharcha|paise|paisy|qeemat|qimat)\b|قیمت|ریٹ|پیسے|پیسہ|خرچ|چارج|فیس(?! ?بک)|بجٹ|کتنے (کا|کی|میں)|پرائس|پیکج(?!نگ)/i, chips: ['start', 'whatsapp'], a: priceText(null) },
  { id: 'work', re: /\b(portfolio|samples?|examples?|previous work|past work|your work|case stud\w+|clients?|namoon\w*|pehle ka kaam)\b|پورٹ فولیو|نمون|پچھلا کام|پہلے کا کام|سیمپل|کلائنٹ/i, chips: ['work', 'pack', 'portfolio'], a: opt('Here is the work: packaging, identities and campaigns. The full portfolio can be downloaded as a PDF too.', 'یہ رہا کام: پیکجنگ، برانڈز اور کمپینز۔ مکمل پورٹ فولیو PDF میں ڈاؤن لوڈ بھی ہو سکتا ہے۔', 'Ye raha kaam: packaging, brands aur campaigns. Mukammal portfolio PDF mein download bhi ho sakta hai.') },
  { id: 'where', re: /\b(where|location|address|based|office|city|country|international|abroad|overseas|kahan|kidhar)\b|کہاں|پتہ|دفتر|آفس|شہر|ملک|باہر/i, chips: ['whatsapp', 'call'], a: opt('The studio is in Gujranwala, Pakistan, and works remotely with clients in the UAE, Saudi Arabia, UK, US and Europe too.', 'اسٹوڈیو گوجرانوالہ، پاکستان میں ہے، اور UAE، سعودی عرب، UK، امریکہ اور یورپ کے کلائنٹس کے ساتھ آن لائن کام ہوتا ہے۔', 'Studio Gujranwala, Pakistan mein hai, aur UAE, Saudi Arabia, UK, US aur Europe ke clients ke saath online kaam hota hai.') },
  { id: 'contact', re: /\b(contact|whats ?app|phone|number|email|call|meeting|talk|speak|human|khizar|raabta|rabta|baat)\b|رابطہ|واٹس|فون|نمبر|کال|ای میل|ملاقات|میٹنگ|بات کر/i, chips: ['whatsapp', 'call', 'form'], a: opt('WhatsApp is the quickest: +92 342 0255825. Khizar replies himself, usually within one working day.', 'سب سے جلدی واٹس ایپ پر: ‎+92 342 0255825۔ خضر خود جواب دیتے ہیں، عموماً ایک ورکنگ ڈے میں۔', 'Sab se jaldi WhatsApp par: +92 342 0255825. Khizar khud jawab dete hain, aam tor par ek working day mein.') },
  { id: 'monthly', re: /\b(monthly|retainer|per month|mahana|har mahine|partnership)\b|ماہانہ|ہر مہینے/i, chips: ['start', 'whatsapp'], a: opt('Yes. A monthly partnership covers content, campaigns, packaging updates and website changes for a fixed monthly fee, with a minimum of 3 months.', 'جی۔ ماہانہ پارٹنرشپ میں کانٹینٹ، کمپینز، پیکجنگ اور ویب سائٹ کی تبدیلیاں ایک طے شدہ ماہانہ فیس پر ہوتی ہیں، کم از کم 3 مہینے۔', 'Ji. Monthly partnership mein content, campaigns, packaging aur website ki tabdeeliyan ek tay shuda monthly fee par hoti hain, kam az kam 3 mahine.') },
  { id: 'about', re: /\b(who are you|who is|about|experience|founder|team|kaun|tajurba)\b|کون|تجربہ|ٹیم/i, chips: ['work', 'start'], a: opt('Made By Khizar is led by Khizar Hayat, who works on every project himself. He has designed packaging for 450+ product SKUs, plus identities, websites and campaigns.', 'Made By Khizar خضر حیات کا اسٹوڈیو ہے، وہ ہر پروجیکٹ پر خود کام کرتے ہیں۔ 450 سے زیادہ پروڈکٹس کی پیکجنگ، برانڈز، ویب سائٹس اور کمپینز بنا چکے ہیں۔', 'Made By Khizar, Khizar Hayat ka studio hai, woh har project par khud kaam karte hain. 450 se zyada products ki packaging, brands, websites aur campaigns bana chuke hain.') },
  { id: 'services', re: /\b(services?|what (do|can) you (do|offer|make)|offer|kya karte|kia karty|kya kaam)\b|سروس|خدمات|کیا (کرتے|کام|بناتے)/i, chips: ['@services'], a: opt('MBK does all of these. Tap one to know more:', 'یہ سب کام ہوتے ہیں۔ مزید جاننے کے لیے کسی ایک کو دبائیں:', 'Ye sab kaam hote hain. Mazeed jaanne ke liye kisi ek ko dabayein:') },
  { id: 'thanks', re: /\b(thanks?|thank you|shukriya|great|perfect|bye)\b|شکریہ|مہربانی|خدا حافظ/i, chips: ['start', 'whatsapp'], a: opt('You’re welcome! Shall we start your project?', 'خوشی ہوئی! پروجیکٹ شروع کریں؟', 'Khushi hui! Project shuru karein?') },
  { id: 'hello', re: /\b(hi|hello|hey|salam|salaam|assalam\w*|aoa)\b|سلام|ہیلو/i, chips: ['start', 'price', 'services', 'work'], a: UI.hello },
];
const UNKNOWN = opt('I don’t want to guess that one. Khizar can answer it on WhatsApp, or pick a topic:', 'اس کا میں اندازے سے جواب نہیں دینا چاہتی۔ خضر واٹس ایپ پر بتا دیں گے، یا نیچے سے چن لیں:', 'Is ka main andaze se jawab nahi dena chahti. Khizar WhatsApp par bata denge, ya neeche se chun lein:');

/**
 * Built-in answer: used when live AI is off or fails.
 * @param {string} text @param {Lang} lang
 * @returns {{ id: string, text: string, chips: string[], service: string|null }}
 */
export function answer(text, lang) {
  const service = serviceIn(text);
  const topic = TOPICS.find((t) => t.re.test(text));
  if (topic?.id === 'price') return { id: 'price', text: priceText(service)[lang], chips: topic.chips, service };
  // "Do you design packaging?" is about the service unless a sharper question was asked.
  if (service && (!topic || ['hello', 'services', 'about', 'thanks', 'contact', 'where'].includes(topic.id))) return about(service, lang);
  if (topic) return { id: topic.id, text: topic.a[lang], chips: topic.chips, service };
  return { id: 'unknown', text: UNKNOWN[lang], chips: ['whatsapp', 'price', 'services', 'start'], service: null };
}

/** @param {string} service @param {Lang} lang */
export function about(service, lang) {
  return { id: 'service', text: ABOUT[service][lang], chips: ['start', 'price', service === 'packaging' ? 'pack' : 'whatsapp'], service };
}

/** True when a reply names an amount of money. The live AI may not quote prices. @param {string} s */
export const namesPrice = (s) =>
  /(?:[$£€₨]|\b(?:usd|pkr|rs|aed|sar|gbp|eur|rupees?|dollars?|rupay|rupaye|lakh|hazar)\b|روپ|ڈالر|ہزار|لاکھ)\.?\s*[\d٠-٩۰-۹]|[\d٠-٩۰-۹][\d,.٠-٩۰-۹]*\s*(?:[$£€₨]|k\b|usd|pkr|rs\b|aed|sar|gbp|eur|rupees?|dollars?|rupay|rupaye|lakh|hazar|روپ|ڈالر|ہزار|لاکھ)/i.test(s);
