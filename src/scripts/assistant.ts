/** The assistant panel (components/assistant/Assistant.astro). Answers come from lib/assistant/brain.js. */
import { SITE } from '../data/site';
import { track } from './analytics';
import { SERVICES, UI, about, answer, contactLink, detectLang, nextQuestion, whatsappLink } from '../lib/assistant/brain.js';

type Lang = 'en' | 'ur' | 'ru';
type Chip = { label: string; run?: () => void; href?: string; main?: boolean };

export function initAssistant() {
  const root = document.querySelector<HTMLElement>('[data-ai]');
  if (!root) return;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const openBtn = $<HTMLButtonElement>('[data-ai-open]');
  const panel = $('[data-ai-panel]');
  const log = $('[data-ai-log]');
  const form = $<HTMLFormElement>('[data-ai-form]');
  const input = $<HTMLInputElement>('#ai-q');
  const note = $('[data-ai-note]');
  const langBtn = $<HTMLButtonElement>('[data-ai-lang]');

  let lang: Lang = 'en';
  let brief: Record<string, string> = {};
  let asking: string | null = null; // the guided question waiting for an answer
  let live = true; // until the server says there is no AI key
  let busy = false;
  const turns: { role: 'user' | 'assistant'; text: string }[] = [];

  const t = (k: string) => UI[k][lang];
  const attrs = (el: HTMLElement) => { el.lang = lang === 'ur' ? 'ur' : lang === 'ru' ? 'ur-Latn' : 'en'; el.dir = lang === 'ur' ? 'rtl' : 'ltr'; };

  function setLang(l: Lang) {
    lang = l;
    input.placeholder = t('placeholder');
    input.lang = l === 'ur' ? 'ur' : '';
    note.textContent = t('note');
    attrs(note);
    langBtn.textContent = l === 'ur' ? 'English' : 'اردو';
    langBtn.lang = l === 'ur' ? 'en' : 'ur';
  }

  function add(el: HTMLElement) {
    log.append(el);
    // Bring the start of the newest message into view, not just the end of the log.
    log.scrollTop = log.scrollHeight;
  }
  function say(text: string, me = false) {
    const p = document.createElement('p');
    p.className = `ai__m${me ? ' ai__m--me' : ''}`;
    if (me) p.dir = 'auto'; else attrs(p);
    if (me && /[\u0600-\u06FF]/.test(text)) p.lang = 'ur';
    p.textContent = text;
    add(p);
    turns.push({ role: me ? 'user' : 'assistant', text });
  }
  function chips(list: Chip[]) {
    log.querySelectorAll('.ai__chips').forEach((c) => c.remove()); // only the latest options stay
    if (!list.length) return;
    const box = document.createElement('div');
    box.className = 'ai__chips';
    attrs(box);
    list.forEach((c) => {
      const el = document.createElement(c.href ? 'a' : 'button');
      el.textContent = c.label;
      if (c.main) el.className = 'is-main';
      if (el instanceof HTMLAnchorElement) {
        el.href = c.href!;
        if (/^https?:/.test(c.href!)) { el.target = '_blank'; el.rel = 'noopener'; }
        el.dataset.cta = 'assistant';
      } else {
        el.type = 'button';
        el.addEventListener('click', () => {
          if (busy) return;
          say(c.label, true);
          c.run!();
          (log.querySelector<HTMLElement>('.ai__chips button, .ai__chips a') || input).focus({ preventScroll: true });
        });
      }
      box.append(el);
    });
    add(box);
  }

  const aboutService = (s: string) => { const a = about(s, lang); say(a.text); chips(a.chips.map((k) => named(k, s))); };
  /** A chip by its UI key. */
  function named(k: string, service: string | null = null): Chip {
    const links: Record<string, string> = { whatsapp: whatsappLink(service ? { service } : {}), call: SITE.calendly, form: contactLink(service ? { service } : {}), work: '/work', pack: '/work/packaging', portfolio: '/portfolio', refund: '/refund-policy' };
    if (links[k]) return { label: t(k), href: links[k], main: k === 'whatsapp' };
    if (k === 'start') return { label: t(k), run: () => startBrief(service) };
    return { label: t(k), run: () => reply(k === 'price' ? `price ${service || ''}` : k) };
  }
  const serviceChips = (): Chip[] => Object.entries(SERVICES).map(([k, s]) => ({ label: s.name[lang], run: () => aboutService(k) }));

  function startBrief(service: string | null) {
    brief = service ? { service } : {};
    ask();
  }
  function ask() {
    const q = nextQuestion(brief);
    asking = q?.key ?? null;
    if (!q) {
      say(t('done'));
      chips([{ label: t('send'), href: whatsappLink(brief), main: true }, { label: t('form'), href: contactLink(brief) }, { label: t('call'), href: SITE.calendly }, { label: t('again'), run: hello }]);
      track('assistant_brief_done', { event_category: 'Lead Engagement', event_label: brief.service });
      return;
    }
    say(q.q[lang]);
    // Answers are stored in English, so Khizar's WhatsApp message always reads the same.
    chips(q.o.map((o: { en: string; ur: string; ru: string; value?: string }) => ({ label: o[lang], run: () => { brief[q.key] = o.value || o.en; ask(); } })));
  }

  function hello() {
    brief = {};
    asking = null;
    say(t('hello'));
    chips(['start', 'price', 'services', 'work'].map((k) => named(k)));
  }

  /** Built-in answer. */
  function reply(text: string) {
    asking = null;
    const a = answer(text, lang);
    say(a.text);
    chips(a.chips[0] === '@services' ? serviceChips() : a.chips.map((k) => named(k, a.service)));
  }

  /** Live AI answer, or null when it is off, slow or fails. */
  async function fromServer(): Promise<string | null> {
    if (!live) return null;
    try {
      const r = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: turns.slice(-8) }),
        signal: AbortSignal.timeout(12000),
      });
      if (r.status === 404 || r.status === 405) live = false;
      if (!r.ok) return null;
      const d = await r.json();
      if (d.live === false) live = false;
      return typeof d.reply === 'string' && d.reply ? d.reply : null;
    } catch { return null; }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || busy) return;
    input.value = '';
    const next = detectLang(text, lang) as Lang;
    if (next !== lang) setLang(next);
    say(text, true);

    // A typed answer to a guided question, unless it is clearly a question of its own.
    if (asking && asking !== 'service' && !/[?؟]/.test(text)) { brief[asking] = text.slice(0, 160); ask(); return; }

    busy = true;
    chips([]);
    const wait = document.createElement('p');
    wait.className = 'ai__m ai__m--wait';
    wait.innerHTML = '<span class="visually-hidden">Typing</span><i></i><i></i><i></i>';
    if (live) add(wait);
    const ai = await fromServer();
    wait.remove();
    busy = false;
    if (!ai) { reply(text); return; }
    asking = null;
    say(ai);
    const a = answer(text, lang); // the same topic decides which buttons fit
    chips((a.chips[0] === '@services' ? ['start', 'price', 'work'] : a.chips).map((k) => named(k, a.service)));
  });

  langBtn.addEventListener('click', () => {
    if (busy) return;
    setLang(lang === 'ur' ? 'en' : 'ur');
    if (asking) ask(); else hello();
  });

  // Phones: the keyboard covers the page instead of resizing it, so keep the
  // panel inside the part that is still visible, with the newest message in view.
  const vv = window.visualViewport;
  const seat = () => {
    if (!vv || panel.hidden || vv.scale > 1.05) return;
    const kb = Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop));
    const typing = innerHeight - vv.height > 120;
    panel.style.setProperty('--kb', `${kb}px`);
    panel.style.setProperty('--vvh', `${Math.round(vv.height)}px`);
    if (typing !== root.classList.contains('is-typing')) {
      root.classList.toggle('is-typing', typing);
      log.scrollTop = log.scrollHeight;
    }
  };
  vv?.addEventListener('resize', seat);
  vv?.addEventListener('scroll', seat);

  const setOpen = (on: boolean) => {
    panel.hidden = !on;
    root.classList.toggle('is-open', on);
    openBtn.setAttribute('aria-expanded', String(on));
    seat();
    if (on) {
      if (!log.children.length) { hello(); track('assistant_open', { event_category: 'Engagement', event_label: 'Home' }); }
      // A focused text field would pop the keyboard over the options on a phone.
      if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
      else log.focus({ preventScroll: true });
    } else openBtn.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => setOpen(true));
  $('[data-ai-close]').addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  addEventListener('scroll', () => root.classList.toggle('is-top', scrollY < innerHeight * 0.4), { passive: true });
  setLang('en');
}
