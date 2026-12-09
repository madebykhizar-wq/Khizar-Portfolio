/**
 * MBK motion system — one language, shared presets.
 *
 * GSAP + ScrollTrigger are loaded once (this module) and drive every preset.
 * Lenis provides light smooth scrolling (wheel only, no scroll-jacking) and is
 * synced to ScrollTrigger through the GSAP ticker.
 *
 * Presets (data attributes, set in markup):
 *   [data-reveal]              fade + 24px rise, 0.06s stagger within a batch
 *   [data-reveal="image"]      clip-path reveal + inner image scale 1.08 → 1
 *   [data-reveal="mask"]       clip-path reveal (no movement)
 *   [data-reveal-lines]        headline: words slide up from behind a clip, line by line
 *                              (an element containing .line-mask children animates those lines)
 *   [data-draw] (SVG, pathLength="1")  stroke draws in when its [data-draw-root] enters;
 *                              [data-node] elements in the same root fade in after the lines
 *   [data-draw="fade"]         dashed strokes: fade instead of draw
 *   [data-grow="x"|"y"]        HTML connector lines that scale in with the drawing
 *   [data-progress]            a line scaled by scroll position (scrubbed), e.g. the journey
 *   [data-step]                gets .is-active as it passes 70% of the viewport
 *   [data-count]               number counts up once when visible
 *   [data-parallax="6"]        subtle parallax (percent, capped at 8) on large images
 *   [data-register]            "into register": colour plates (.reg__plate) start offset and
 *                              converge on the ink layer (.reg__ink), then fade out
 *
 * Rules: initial hidden states exist only under html.js-motion (set inline in
 * the head, removed by a failsafe if this module never runs), so content is
 * visible without JavaScript and with prefers-reduced-motion. Only transform,
 * opacity and clip-path are animated.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionOn = () => root.classList.contains('js-motion') && !reduced;

const EASE = 'expo.out'; // ≈ cubic-bezier(0.16, 1, 0.3, 1) used in CSS (--ease-out)
const DUR = 0.9;
const STAGGER = 0.06;
// Not clamp(): a clamped start sits at exactly scroll 0 for anything already on
// screen at load, and ScrollTrigger only fires once scroll is *past* the start,
// so above-the-fold content stayed hidden until the first scroll. Every animated
// element sits above the footer, so all of them can reach the 88% line.
const START = 'top 88%';

let lenis: Lenis | null = null;

/* ------------------------------------------------------------------ */
/* Smooth scrolling                                                    */
/* ------------------------------------------------------------------ */
export function initSmoothScroll() {
  if (!motionOn()) return null;
  lenis = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false, anchors: { offset: -80 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
  return lenis;
}

export const pauseScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();

/* ------------------------------------------------------------------ */
/* Headline line mask                                                  */
/* ------------------------------------------------------------------ */
/** Wrap every word in a clip mask, keeping inline markup such as <em>. */
function splitWords(el: HTMLElement) {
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
      const mask = document.createElement('span');
      mask.className = 'wmask';
      const inner = document.createElement('span');
      inner.className = 'wmask__in';
      inner.textContent = part;
      mask.appendChild(inner);
      frag.appendChild(mask);
    }
    node.parentNode?.replaceChild(frag, node);
  }
  el.classList.add('is-split');
}

function lineTargets(el: HTMLElement): HTMLElement[][] {
  const manual = el.querySelectorAll<HTMLElement>('.line-mask > span');
  if (manual.length) return [...manual].map((s) => [s]);
  const words = [...el.querySelectorAll<HTMLElement>('.wmask__in')];
  const lines: HTMLElement[][] = [];
  let lastTop = -Infinity;
  for (const w of words) {
    const top = Math.round((w.parentElement as HTMLElement).offsetTop);
    if (Math.abs(top - lastTop) > 4) {
      lines.push([]);
      lastTop = top;
    }
    lines[lines.length - 1].push(w);
  }
  return lines;
}

function revealLines(el: HTMLElement, delay = 0) {
  const lines = lineTargets(el);
  const tl = gsap.timeline({ delay });
  lines.forEach((words, i) => {
    tl.to(words, { yPercent: 0, duration: 1, ease: EASE }, i * 0.1);
  });
  el.classList.add('is-in');
}

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */
function initHeadlines() {
  const els = gsap.utils.toArray<HTMLElement>('[data-reveal-lines]');
  for (const el of els) {
    if (!el.querySelector('.line-mask')) splitWords(el);
    const targets = el.querySelectorAll('.wmask__in, .line-mask > span');
    gsap.set(targets, { yPercent: 110 });
    el.classList.add('is-armed');
    ScrollTrigger.create({ trigger: el, start: START, once: true, onEnter: () => revealLines(el) });
  }
}

function initFades() {
  const els = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="image"]):not([data-reveal="mask"])');
  ScrollTrigger.batch(els, {
    start: START,
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: DUR,
        ease: EASE,
        stagger: STAGGER,
        overwrite: true,
        // Hand the final state back to CSS so hover transforms keep working
        onComplete: () => {
          batch.forEach((el) => el.classList.add('is-in'));
          gsap.set(batch, { clearProps: 'opacity,transform' });
        },
      }),
  });
}

function initImages() {
  gsap.utils.toArray<HTMLElement>('[data-reveal="image"], [data-reveal="mask"]').forEach((el) => {
    const img = el.dataset.reveal === 'image' ? el.querySelector('img, video') : null;
    ScrollTrigger.create({
      trigger: el,
      start: START,
      once: true,
      onEnter: () => {
        gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: EASE });
        if (img) gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1, ease: EASE, clearProps: 'transform' });
      },
    });
  });
}

/** Any drawn/grown/node element without an explicit root uses its nearest svg/figure. */
function adoptOrphans() {
  document.querySelectorAll<HTMLElement>('[data-draw], [data-node], [data-grow]').forEach((el) => {
    if (el.closest('[data-draw-root]')) return;
    const host = (el.closest('figure, svg') as HTMLElement | null) || el.parentElement;
    host?.setAttribute('data-draw-root', '');
  });
}

function initDrawings() {
  adoptOrphans();
  gsap.utils.toArray<HTMLElement>('[data-draw-root]').forEach((rootEl) => {
    const lines = rootEl.querySelectorAll<SVGElement>('[data-draw]:not([data-draw="fade"])');
    const fades = rootEl.querySelectorAll<SVGElement>('[data-draw="fade"]');
    const nodes = rootEl.querySelectorAll<HTMLElement | SVGElement>('[data-node]');
    const growX = rootEl.querySelectorAll<HTMLElement>('[data-grow="x"]');
    const growY = rootEl.querySelectorAll<HTMLElement>('[data-grow="y"]');
    const tl = gsap.timeline({ paused: true, onComplete: () => rootEl.classList.add('is-in') });
    // Cap the total stagger so large groups (icon grids) never take more than ~1.2s to finish
    if (lines.length) tl.to(lines, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', stagger: { amount: Math.min(0.08 * lines.length, 1.2) } }, 0);
    if (growY.length) tl.to(growY, { scaleY: 1, duration: 0.7, ease: 'power2.inOut', stagger: 0.08 }, 0);
    if (growX.length) tl.to(growX, { scaleX: 1, duration: 0.8, ease: 'power2.inOut', stagger: 0.08 }, 0.25);
    if (fades.length) tl.to(fades, { opacity: 1, duration: 0.6, ease: 'none', stagger: { amount: Math.min(0.05 * fades.length, 0.8) } }, 0.2);
    if (nodes.length) tl.to(nodes, { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: EASE, stagger: STAGGER }, lines.length ? 0.55 : 0);
    ScrollTrigger.create({ trigger: rootEl, start: 'top 80%', once: true, onEnter: () => tl.play() });
  });
}

function initProgress() {
  // Lines drawn by scroll position. CSS reads --p (0 → 1) as scaleX or scaleY
  // depending on the breakpoint, so the same tween works horizontally and vertically.
  gsap.utils.toArray<HTMLElement>('[data-progress]').forEach((line) => {
    const trigger = (line.closest('[data-progress-root]') as HTMLElement) || line.parentElement!;
    const steps = [...trigger.querySelectorAll<HTMLElement>('[data-progress-step]')];
    gsap.fromTo(
      line,
      { '--p': 0 },
      {
        '--p': 1,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: 0.6,
          onUpdate: (self) => {
            const n = Math.max(1, steps.length - 1);
            steps.forEach((st, i) => st.classList.toggle('is-active', self.progress >= i / n - 0.02));
          },
        },
      }
    );
  });
  gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 70%',
      onEnter: () => step.classList.add('is-active'),
      onLeaveBack: () => step.classList.remove('is-active'),
    });
  });
}

function initCounters() {
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count);
    if (!Number.isFinite(to)) return;
    const suffix = el.dataset.suffix || '';
    const obj = { v: 0 };
    el.textContent = `0${suffix}`;
    ScrollTrigger.create({
      trigger: el,
      start: START,
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: to,
          duration: 1.2,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = `${Math.round(obj.v)}${suffix}`),
        }),
    });
  });
}

function initParallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = Math.min(8, Math.abs(Number(el.dataset.parallax || 6)));
    gsap.fromTo(
      el,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });
}

/* ------------------------------------------------------------------ */
/* Into register (MBK signature)                                       */
/* ------------------------------------------------------------------ */
function initRegister() {
  const off = parseFloat(getComputedStyle(root).getPropertyValue('--register-offset')) || 8;
  gsap.utils.toArray<HTMLElement>('[data-register]').forEach((el) => {
    const ink = el.querySelector('.reg__ink');
    const [a, b] = el.querySelectorAll('.reg__plate');
    const tl = gsap.timeline({ paused: true, onStart: () => el.classList.add('is-in') });
    tl.fromTo(a, { x: -off, y: off * 0.4, opacity: 0.7 }, { x: 0, y: 0, duration: DUR, ease: EASE }, 0)
      .fromTo(b, { x: off, y: -off * 0.4, opacity: 0.7 }, { x: 0, y: 0, duration: DUR, ease: EASE }, 0)
      .fromTo(ink, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out' }, 0.45)
      .to([a, b], { opacity: 0, duration: 0.3, ease: 'power1.out' }, DUR - 0.15);
    ScrollTrigger.create({ trigger: el, start: START, once: true, onEnter: () => tl.play() });
  });
}

/** Everything that needs final states when motion is off (reduced motion / failsafe). */
function showStatic() {
  document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-lines], [data-draw-root], [data-step], [data-register]').forEach((el) => {
    el.classList.add('is-in');
  });
  document.querySelectorAll<HTMLElement>('[data-step], [data-progress-step]').forEach((el) => el.classList.add('is-active'));
}

export function initMotion() {
  if (!motionOn()) {
    showStatic();
    return;
  }
  initHeadlines();
  initFades();
  initImages();
  initDrawings();
  initProgress();
  initCounters();
  initParallax();
  initRegister();
  // Recalculate once fonts and late images settle (no layout shift, just trigger positions)
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* ------------------------------------------------------------------ */
/* Interaction helpers                                                 */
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
        /* clipboard blocked — the mailto link is still visible */
      }
    });
  });
}

/** Magnetic hover — main CTA only ([data-magnetic]), desktop pointers only. */
export function initMagnetic() {
  if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}
