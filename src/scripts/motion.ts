/**
 * MBK "Mono" motion system. GSAP + ScrollTrigger drive every preset; Lenis
 * gives light smooth scrolling (wheel only) synced through the GSAP ticker.
 *
 * Presets (data attributes in markup):
 *   [data-reveal]            fade + 28px rise, batched with a 0.07s stagger
 *   [data-reveal="image"]    clip-path wipe from the bottom, inner media 1.15 → 1
 *   main h1/h2/h3            split into letters (SplitText), rise in on scroll, wave + accent on hover/touch
 *   spotlight                accent disc follows the cursor/finger (colour only on interaction)
 *   [data-rule]              1px rule draws left → right
 *   [data-count]             number counts up once in view (data-suffix optional)
 *   [data-parallax]          inner media drifts against the scroll (percent, max 12)
 *   [data-scrub-words]       paragraph: each word goes 0.78 → 1 opacity with scroll (stays AA)
 *   [data-rotator]           stacked words cycle through a mask (hero "we make ___")
 *   [data-hero]              home hero: type drifts/scales out on scroll
 *   [data-hscroll]           desktop: pinned section whose track scrolls sideways
 *   [data-preview]           list with a cursor-following image preview (fine pointers)
 *
 * Hidden start states exist only under html.js-motion (set inline in <head>,
 * removed by a failsafe if this module never runs), so everything is visible
 * without JS and with prefers-reduced-motion. Only transform, opacity and
 * clip-path are animated.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionOn = () => root.classList.contains('js-motion') && !reduced;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const EASE = 'expo.out';
const DUR = 1;
const START = 'top 90%';

let lenis: Lenis | null = null;

/* ------------------------------------------------------------------ */
export function initSmoothScroll() {
  if (!motionOn()) return null;
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true, syncTouch: false, anchors: { offset: -80 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
  return lenis;
}

/* ------------------------------------------------------------------ */
/* Word splitting (keeps inline markup such as <em>)                    */
/* ------------------------------------------------------------------ */
function splitWords(el: HTMLElement, masked = true) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  for (const node of texts) {
    const parts = (node.textContent || '').split(/(\s+)/);
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      const inner = document.createElement('span');
      inner.className = masked ? 'wmask__in' : 'sw';
      inner.textContent = part;
      if (masked) {
        const mask = document.createElement('span');
        mask.className = 'wmask';
        mask.appendChild(inner);
        frag.appendChild(mask);
      } else frag.appendChild(inner);
    }
    node.parentNode?.replaceChild(frag, node);
  }
}

/* ------------------------------------------------------------------ */
function initFades() {
  const els = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="image"])');
  ScrollTrigger.batch(els, {
    start: START,
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: DUR,
        ease: EASE,
        stagger: 0.07,
        overwrite: true,
        onComplete: () => {
          batch.forEach((el) => el.classList.add('is-in'));
          gsap.set(batch, { clearProps: 'opacity,transform' });
        },
      }),
  });
}

function initImages() {
  for (const el of gsap.utils.toArray<HTMLElement>('[data-reveal="image"]')) {
    const media = el.querySelector('[data-duo]') || el.querySelector('img, video');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut',
          onComplete: () => { el.classList.add('is-in'); gsap.set(el, { clearProps: 'clipPath' }); },
        });
        if (media && !el.hasAttribute('data-parallax') && !el.querySelector('[data-parallax]')) gsap.fromTo(media, { scale: 1.15 }, { scale: 1, duration: 1.6, ease: EASE, clearProps: 'transform' });
      },
    });
  }
}

function initRules() {
  for (const el of gsap.utils.toArray<HTMLElement>('[data-rule]')) {
    ScrollTrigger.create({
      trigger: el, start: START, once: true,
      onEnter: () => gsap.to(el, { scaleX: 1, duration: 1.2, ease: 'expo.inOut', onComplete: () => { el.classList.add('is-in'); gsap.set(el, { clearProps: 'transform' }); } }),
    });
  }
}

function initCounters() {
  for (const el of gsap.utils.toArray<HTMLElement>('[data-count]')) {
    const to = Number(el.dataset.count);
    if (!Number.isFinite(to)) continue;
    const suffix = el.dataset.suffix || '';
    const obj = { v: 0 };
    // The real value stays in the DOM until the count starts, so nothing reads "0".
    ScrollTrigger.create({
      trigger: el, start: 'top bottom', once: true,
      onEnter: () => gsap.to(obj, { v: to, duration: 1.6, delay: 0.3, ease: 'power3.out', onStart: () => (el.textContent = `0${suffix}`), onUpdate: () => (el.textContent = `${Math.round(obj.v)}${suffix}`) }),
    });
  }
}

function initParallax() {
  for (const el of gsap.utils.toArray<HTMLElement>('[data-parallax]')) {
    const amount = Math.min(12, Math.abs(Number(el.dataset.parallax || 8)));
    const media = el.querySelector('[data-duo]') || el.querySelector('img, video') || el;
    gsap.set(media, { scale: 1 + amount / 50 });
    gsap.fromTo(media, { yPercent: -amount / 2 }, {
      yPercent: amount / 2, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }
}

function initScrubWords() {
  for (const el of gsap.utils.toArray<HTMLElement>('[data-scrub-words]')) {
    splitWords(el, false);
    const words = el.querySelectorAll('.sw');
    // Starts at 0.78 so the not-yet-lit words still meet WCAG AA on blue, black and white.
    gsap.fromTo(words, { opacity: 0.78 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.4 },
    });
  }
}

function initRotators() {
  for (const el of gsap.utils.toArray<HTMLElement>('[data-rotator]')) {
    const items = [...el.querySelectorAll<HTMLElement>('[data-rotator-item]')];
    if (items.length < 2) continue;
    el.classList.add('is-rotating');
    gsap.set(items, { yPercent: 110 });
    gsap.set(items[0], { yPercent: 0 });
    let i = 0;
    const step = () => {
      const cur = items[i];
      i = (i + 1) % items.length;
      const nxt = items[i];
      gsap.to(cur, { yPercent: -110, duration: 0.9, ease: 'expo.inOut' });
      gsap.fromTo(nxt, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.inOut' });
    };
    let timer = window.setInterval(step, 2200);
    document.addEventListener('visibilitychange', () => {
      window.clearInterval(timer);
      if (!document.hidden) timer = window.setInterval(step, 2200);
    });
  }
}

/** Accent colours: the site is black and white at rest; these appear only on interaction. */
const ACCENTS = ['#ff4f1a', '#2a2aff', '#c8f53c'];
const pick = () => ACCENTS[Math.floor(Math.random() * ACCENTS.length)];
const rnd = gsap.utils.random;

/** A letter jumps, tilts and flashes an accent, then springs back to black/white. */
function jump(c: HTMLElement, i = 0, lift = -22) {
  if (c.dataset.busy) return;
  c.dataset.busy = '1';
  gsap.timeline({ delay: i * 0.03, onComplete: () => delete c.dataset.busy })
    .to(c, { yPercent: lift, rotation: rnd(-16, 16), color: pick(), duration: 0.22, ease: 'power2.out' })
    .to(c, { yPercent: 0, rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' })
    .to(c, { color: '', duration: 0.5, clearProps: 'color' }, '-=0.55');
}
/** Wave through a set of letters: hover on desktop, tap or touch on phones. */
function bindWave(host: HTMLElement, chars: HTMLElement[], lift = -22) {
  if (finePointer) chars.forEach((c) => c.addEventListener('pointerenter', () => jump(c, 0, lift)));
  host.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') chars.forEach((c, i) => jump(c, i * 0.6, lift)); }, { passive: true });
  host.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !finePointer) chars.forEach((c, i) => jump(c, i * 0.6, lift)); });
}

/** Photos sit in greyscale and wipe to colour only while touched or hovered (hover is CSS). */
function initDuo() {
  for (const el of gsap.utils.toArray<HTMLElement>('[data-duo]')) {
    let t = 0;
    el.addEventListener('touchstart', () => { clearTimeout(t); el.classList.add('is-colour'); }, { passive: true });
    const off = () => { t = window.setTimeout(() => el.classList.remove('is-colour'), 900); };
    el.addEventListener('touchend', off, { passive: true });
    el.addEventListener('touchcancel', off, { passive: true });
  }
}

/**
 * Every heading in <main> is split into letters (SplitText, word masks) and
 * rises in as it scrolls into view; on hover (or tap/touch) its letters jump
 * and flash an accent, then settle back to black and white. SplitText puts
 * the full text in an aria-label and hides the letters, so screen readers
 * still read one heading.
 */
export const HEADING_SELECTOR = 'main :is(h1, h2, h3):not(.label, .visually-hidden, [data-hero-title], [data-no-split])';
function splitHeading(el: HTMLElement) {
    if (el.classList.contains('sh-ready')) return;
    if (el.closest('[hidden], .hero')) { el.classList.add('sh-ready'); return; }
    const split = SplitText.create(el, { type: 'words, chars', mask: 'words', tag: 'span', charsClass: 'char', wordsClass: 'word', aria: 'auto' });
    const chars = split.chars as HTMLElement[];
    gsap.set(chars, { yPercent: 115, rotation: () => rnd(-12, 12) });
    el.classList.add('sh-ready');
    const big = el.matches('h1, h2, .h1, .h2, .mega');
    ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => gsap.to(chars, {
        yPercent: 0, rotation: 0, duration: big ? 1.1 : 0.9, ease: big ? 'back.out(1.4)' : 'expo.out',
        stagger: { each: big ? 0.022 : 0.012, from: 'start' },
      }),
    });
    // The whole heading (or the card/link around it) wakes its letters.
    bindWave((el.closest('a') as HTMLElement) || el, chars, big ? -18 : -24);
}
/** Headings on screen split straight away; the rest split in idle time so start-up stays light. */
function initHeadings() {
  const all = gsap.utils.toArray<HTMLElement>(HEADING_SELECTOR);
  const now: HTMLElement[] = [];
  const later: HTMLElement[] = [];
  for (const el of all) (el.getBoundingClientRect().top < innerHeight * 1.2 ? now : later).push(el);
  now.forEach(splitHeading);
  // Split anything that is about to scroll into view right away...
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); splitHeading(e.target as HTMLElement); } });
  }, { rootMargin: '0px 0px 75% 0px' });
  later.forEach((el) => io.observe(el));
  // ...and the rest a few at a time when the browser is idle.
  const idle = (cb: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 800 }) : setTimeout(cb, 200));
  const batch = () => {
    later.splice(0, 6).forEach(splitHeading);
    if (later.length) idle(batch);
    else ScrollTrigger.refresh();
  };
  if (later.length) idle(batch);
}

/**
 * Colour spotlight: a soft disc of an accent colour follows the cursor (or the
 * finger while touching) over sections, cards and links. It is blended with
 * multiply on light ground and screen on dark ground, so black text stays
 * black, white text stays white, and only the paper takes the colour. It
 * fades away when the pointer leaves or the finger lifts.
 */
function initSpotlight() {
  const spot = document.createElement('div');
  spot.className = 'spot';
  spot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(spot);
  gsap.set(spot, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
  const xTo = gsap.quickTo(spot, 'x', { duration: 0.55, ease: 'power3.out' });
  const yTo = gsap.quickTo(spot, 'y', { duration: 0.55, ease: 'power3.out' });
  let zone: HTMLElement | null = null;
  let visible = false;
  let colourIdx = 0;
  const show = (z: HTMLElement) => {
    if (z !== zone) {
      zone = z;
      const dark = !!z.closest('.section--dark, .on-dark, .site-footer');
      // Lime is too light under white text, so dark ground uses orange and blue only.
      const set = dark ? ACCENTS.slice(0, 2) : ACCENTS;
      colourIdx = (colourIdx + 1) % set.length;
      spot.style.background = set[colourIdx];
      spot.classList.toggle('spot--dark', dark);
    }
    if (!visible) { visible = true; gsap.to(spot, { scale: 1, opacity: 0.55, duration: 0.6, ease: 'expo.out', overwrite: 'auto' }); }
  };
  const hide = () => {
    if (!visible) return;
    visible = false;
    zone = null;
    gsap.to(spot, { scale: 0, opacity: 0, duration: 0.7, ease: 'expo.out', overwrite: 'auto' });
  };
  const ZONES = 'main section, main article, main nav, main figure, .site-footer, main a, main li';
  const at = (x: number, y: number, target: EventTarget | null) => {
    xTo(x); yTo(y);
    const z = (target as HTMLElement | null)?.closest?.<HTMLElement>(ZONES);
    // The hero has its own colour reveal (the reel), so the spotlight stays out of it.
    if (z && !(target as HTMLElement).closest('input, textarea, select, form, .pb__result, .hero')) show(z); else hide();
  };
  if (finePointer) {
    window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') at(e.clientX, e.clientY, e.target); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
  }
  // Touch: the colour follows the finger while it touches or drags, then fades.
  window.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    gsap.set(spot, { x: t.clientX, y: t.clientY });
    at(t.clientX, t.clientY, e.target);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => { const t = e.touches[0]; at(t.clientX, t.clientY, e.target); }, { passive: true });
  window.addEventListener('touchend', () => window.setTimeout(hide, 250), { passive: true });
  window.addEventListener('touchcancel', hide, { passive: true });
}

/**
 * Home hero letters, in the spirit of gsap.com: every character is split
 * (SplitText) and springs up into place with a small random tilt. Afterwards
 * each letter reacts on hover (desktop) and a tap or touch sends a wave of
 * accent colour through the word. The h1 keeps a hidden plain-text copy for
 * screen readers and search; the animated copy is aria-hidden.
 */
function initHeroLetters() {
  const title = document.querySelector<HTMLElement>('[data-hero-title]');
  if (!title) return;
  const big = [...title.querySelectorAll<HTMLElement>('[data-split]:not([data-split="sub"])')];
  const sub = title.querySelector<HTMLElement>('[data-split="sub"]');
  const bigChars = big.flatMap((el) => SplitText.create(el, { type: 'chars', tag: 'span', charsClass: 'char', aria: 'none' }).chars as HTMLElement[]);
  const subChars = sub ? (SplitText.create(sub, { type: 'chars, words', tag: 'span', charsClass: 'char', wordsClass: 'word', aria: 'none' }).chars as HTMLElement[]) : [];
  title.classList.add('is-split');
  // Split letters lose kerning, so the hero re-measures its equal-width lines.
  window.dispatchEvent(new Event('hero:split'));

  gsap.timeline({ delay: 0.15, onComplete: () => { bindWave(title, bigChars); if (subChars.length) bindWave(sub!, subChars, -30); } })
    .from(bigChars, {
      yPercent: 120, rotation: () => rnd(-28, 28), scale: 0.6, opacity: 0,
      duration: 1.2, ease: 'back.out(1.6)', stagger: { each: 0.045, from: 'start' },
    })
    .from(subChars, { yPercent: 100, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.015 }, 0.55);
}

function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const type = hero.querySelector('[data-hero-type]');
  const fade = hero.querySelectorAll('[data-hero-fade]');
  const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  if (type) tl.to(type, { yPercent: -18, scale: 0.92, transformOrigin: 'center bottom', ease: 'none' }, 0);
  if (fade.length) tl.to(fade, { opacity: 0, y: -40, ease: 'none' }, 0);
}

function initHScroll() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    for (const sec of gsap.utils.toArray<HTMLElement>('[data-hscroll]')) {
      const track = sec.querySelector<HTMLElement>('[data-hscroll-track]');
      if (!track) continue;
      const vp = track.parentElement as HTMLElement;
      const dist = () => {
        const cs = getComputedStyle(vp);
        return Math.max(0, track.scrollWidth + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) - vp.clientWidth);
      };
      gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
    }
  });
}

/** Cursor-following preview for typographic lists ([data-preview] > [data-preview-item][data-preview-src]). */
function initPreview() {
  if (!finePointer) return;
  for (const list of document.querySelectorAll<HTMLElement>('[data-preview]')) {
    const box = document.createElement('div');
    box.className = 'peek';
    box.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    box.appendChild(img);
    document.body.appendChild(box);
    const xTo = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3.out' });
    let shown = false;
    const show = (src: string, ratio?: string) => {
      if (img.getAttribute('src') !== src) {
        img.src = src;
        // The preview takes the image's own shape (no crop, no letterbox).
        box.style.aspectRatio = ratio || '';
      }
      if (!shown) {
        shown = true;
        gsap.to(box, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
        gsap.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 0.8, ease: 'expo.out' });
      }
    };
    const hide = () => {
      shown = false;
      gsap.to(box, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.45, ease: 'expo.in', overwrite: 'auto' });
    };
    gsap.set(box, { clipPath: 'inset(100% 0% 0% 0%)', xPercent: -50, yPercent: -50 });
    list.addEventListener('pointermove', (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const item = (e.target as HTMLElement).closest<HTMLElement>('[data-preview-src]');
      if (item?.dataset.previewSrc) show(item.dataset.previewSrc, item.dataset.previewRatio);
      else if (shown) hide();
    });
    list.addEventListener('pointerleave', hide);
    window.addEventListener('scroll', () => shown && hide(), { passive: true });
  }
}

/** Final states when motion is off (reduced motion or the failsafe). */
function showStatic() {
  document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-lines], [data-rule], main h1, main h2, main h3').forEach((el) => el.classList.add('is-in'));
}

export function initMotion() {
  if (!motionOn()) {
    showStatic();
    return;
  }
  initHeadings();
  initFades();
  initImages();
  initRules();
  initCounters();
  initParallax();
  initScrubWords();
  initRotators();
  initDuo();
  ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(() => initSpotlight());
  initHeroLetters();
  initHero();
  initHScroll();
  initPreview();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* ------------------------------------------------------------------ */
export function initCopyEmail(onCopy: (email: string) => void) {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail || '';
      const label = btn.querySelector<HTMLElement>('[data-copy-label]');
      try {
        await navigator.clipboard.writeText(email);
        if (label) {
          const prev = label.textContent;
          label.textContent = 'Copied';
          setTimeout(() => (label.textContent = prev), 1800);
        }
        onCopy(email);
      } catch {
        /* clipboard blocked: the mailto link is still visible */
      }
    });
  });
}
