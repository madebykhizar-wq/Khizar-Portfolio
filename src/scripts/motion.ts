/**
 * MBK "Mono" motion system. GSAP + ScrollTrigger drive every preset; Lenis
 * gives light smooth scrolling (wheel only) synced through the GSAP ticker.
 *
 * Presets (data attributes in markup):
 *   [data-reveal]            fade + 28px rise, batched with a 0.07s stagger
 *   [data-reveal="image"]    clip-path wipe from the bottom, inner media 1.15 → 1
 *   [data-rule]              1px rule draws left → right
 *   [data-count]             number counts up once in view (data-suffix optional)
 *   [data-parallax]          inner media drifts against the scroll (percent, max 12)
 *   [data-scrub-words]       paragraph: each word goes 0.78 → 1 opacity with scroll (stays AA)
 *   [data-rotator]           stacked words cycle through a mask (hero "we make ___")
 *   [data-hscroll]           desktop: pinned section whose track scrolls sideways
 *   [data-gallery]           desktop: pinned work strip, one project at a time fills the centre
 *   [data-preview]           list with a cursor-following image preview (fine pointers)
 *
 * Hidden start states exist only under html.js-motion (set inline in <head>,
 * removed by a failsafe if this module never runs), so everything is visible
 * without JS and with prefers-reduced-motion. Only transform, opacity and
 * clip-path are animated.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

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

/** Pictures fade in when they arrive instead of painting line by line on slow connections. */
export function initImageFade() {
  if (!motionOn()) return;
  document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]').forEach((img) => {
    if (img.complete) return;
    const show = () => { img.classList.remove('img-wait'); img.classList.add('img-in'); };
    img.classList.add('img-wait');
    img.addEventListener('load', show, { once: true });
    img.addEventListener('error', show, { once: true });
  });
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
  const els = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="image"]):not(.is-in)');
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
  for (const el of gsap.utils.toArray<HTMLElement>('[data-reveal="image"]:not(.is-in)')) {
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
  for (const el of gsap.utils.toArray<HTMLElement>('[data-rule]:not(.is-in)')) {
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
      const slide = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      // Keyboard focus on an item that is off to the side scrolls it into view.
      track.addEventListener('focusin', (e) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>('[data-hscroll-track] > *');
        const st = slide.scrollTrigger;
        if (!item || !st || !(e.target as HTMLElement).matches(':focus-visible')) return;
        const x = item.offsetLeft - track.offsetLeft - (vp.clientWidth - item.offsetWidth) / 2;
        const y = st.start + Math.min(Math.max(x, 0), dist());
        lenis ? lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y);
      });
    }
  });
}

/**
 * Work gallery. One stop per project: at its stop a project fills the screen in
 * the centre, with the one before waiting small on the left and the next one on
 * the right. Between stops they trade places and sizes. The white title panel
 * opens the strip and the white end panel closes it.
 */
function initGallery() {
  const SMALL = 0.56; // size of a waiting project
  const HOLD = 0.16; // part of each step, at both ends, where a project rests
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const undo: (() => void)[] = [];
    for (const sec of gsap.utils.toArray<HTMLElement>('[data-gallery]')) {
      const view = sec.firstElementChild as HTMLElement;
      const intro = sec.querySelector<HTMLElement>('[data-g-intro]');
      const end = sec.querySelector<HTMLElement>('[data-g-end]');
      const panels = [...sec.querySelectorAll<HTMLElement>('[data-g-panel]')].map((el) => ({
        el, media: el.querySelector<HTMLElement>('[data-g-media]')!, cap: el.querySelector<HTMLElement>('[data-g-cap]')!, w: 0,
      }));
      if (!panels.length || !end) continue;
      const pills = end.querySelectorAll('[data-g-pill]');
      const first = intro ? 1 : 0; // stop of the first project
      const stops = first + panels.length; // the end panel is the last stop
      let lead = 0, vw = 0, vh = 0, h = 0, gap = 0, step = 0;
      const measure = () => {
        lead = intro?.offsetWidth ?? 0;
        vw = view.clientWidth;
        vh = view.clientHeight;
        h = panels[0].el.offsetHeight;
        gap = vw * 0.018;
        step = vw * 0.6;
        for (const p of panels) p.w = p.el.offsetWidth;
      };
      const pos = { d: 0 };
      const pop = gsap.fromTo(pills, { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.12, paused: true });
      const ease = gsap.parseEase('sine.inOut');
      const draw = () => {
        const at = Math.min(pos.d * stops, stops - 1e-6);
        const k = Math.floor(at);
        const t = ease(gsap.utils.clamp(0, 1, (at - k - HOLD) / (1 - 2 * HOLD)));
        const now = k + t;
        // Lay the strip out from 0, then slide it so the current stop is centred.
        const size = panels.map((_, i) => gsap.utils.clamp(0, 1, 1 - Math.abs(i + first - now)));
        const centre = intro ? [vw / 2] : [];
        const left: number[] = [];
        let x = intro ? lead + gap : 0;
        panels.forEach((p, i) => {
          const w = p.w * (SMALL + (1 - SMALL) * size[i]);
          left.push(x);
          centre.push(x + w / 2);
          x += w + gap;
        });
        centre.push(x + vw / 2);
        const shift = vw / 2 - gsap.utils.interpolate(centre[k], centre[k + 1], t);
        if (intro) gsap.set(intro, { x: shift });
        panels.forEach((p, i) => {
          const s = SMALL + (1 - SMALL) * size[i];
          gsap.set(p.el, { x: left[i] + shift, y: (vh - h * s) / 2, scale: s });
          gsap.set(p.media, { opacity: 0.5 + 0.5 * size[i] });
          gsap.set(p.cap, { opacity: gsap.utils.clamp(0, 1, (size[i] - 0.8) / 0.18) });
        });
        gsap.set(end, { x: x + shift });
        pop[x + shift < vw * 0.45 ? 'play' : 'reverse']();
      };
      measure();
      const move = gsap.to(pos, {
        d: 1, ease: 'none', onUpdate: draw,
        scrollTrigger: { trigger: sec, start: 'top top', end: () => { measure(); return `+=${step * stops}`; }, pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1, onRefresh: () => { measure(); draw(); } },
      });
      draw();
      sec.classList.add('is-set');
      // Keyboard focus on a link that is off to the side brings its panel in.
      const focus = (e: FocusEvent) => {
        const st = move.scrollTrigger;
        const t = e.target as HTMLElement;
        if (!st || !t.matches(':focus-visible')) return;
        const i = panels.findIndex((p) => p.el.contains(t));
        const y = st.start + step * (i >= 0 ? i + first : end.contains(t) ? stops : 0);
        view.scrollLeft = 0;
        lenis ? lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y);
      };
      sec.addEventListener('focusin', focus);
      undo.push(() => {
        sec.removeEventListener('focusin', focus);
        sec.classList.remove('is-set');
        gsap.set([intro, end, ...pills, ...panels.flatMap((p) => [p.el, p.media, p.cap])].filter(Boolean), { clearProps: 'transform,opacity' });
      });
    }
    return () => undo.forEach((fn) => fn());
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
  document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-lines], [data-rule]').forEach((el) => el.classList.add('is-in'));
}

export function initMotion() {
  if (!motionOn()) {
    showStatic();
    return;
  }
  initFades();
  initImages();
  initRules();
  initCounters();
  initParallax();
  initScrubWords();
  initRotators();
  initGallery();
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
