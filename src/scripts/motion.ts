/**
 * MBK kinetic motion system.
 *
 * GSAP + ScrollTrigger drive the scrubbed effects; Lenis smooths wheel
 * scrolling (touch stays native). Cheap one-shot reveals use an
 * IntersectionObserver + CSS transitions (see global.css), so the main
 * thread does almost nothing per frame.
 *
 * Markup hooks:
 *   [data-reveal] / ="image" / ="mask" / ="pop"   one-shot entrance (adds .is-in)
 *   .kt--scroll                                     kinetic letters rise (adds .is-in)
 *   [data-count]                                    number counts up once
 *   [data-hreel] > [data-hreel-track]               pinned horizontal reel (≥1024px)
 *   [data-grow-in]                                  rounded colour block grows to full bleed
 *   [data-parallax="8"]                             scrubbed parallax (percent)
 *   [data-depth="1.5"]                              pointer parallax inside [data-pointer-zone]
 *   .marq                                           marquee: skew + speed follow scroll velocity
 *   [data-peek="View"]                              pointer sticker label (fine pointers)
 *   [data-magnetic]                                 magnetic CTA (fine pointers)
 *
 * Rules: only transform, opacity and clip-path animate. Hidden states exist
 * only under html.js-motion (never with reduced motion; a failsafe in the
 * head removes it if this module does not run).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionOn = () => root.classList.contains('js-motion') && !reduced;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenis: Lenis | null = null;
let velocity = 0;

/* ------------------------------------------------------------------ */
export function initSmoothScroll() {
  if (!motionOn()) return null;
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true, syncTouch: false, anchors: { offset: -90 } });
  lenis.on('scroll', (l: Lenis) => {
    velocity = l.velocity;
    ScrollTrigger.update();
  });
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
  return lenis;
}

/* ------------------------------------------------------------------ */
/* One-shot reveals (IntersectionObserver + CSS)                       */
/* ------------------------------------------------------------------ */
function initReveals() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal], .kt--scroll, [data-reveal-lines]');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in', 'is-armed'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in', 'is-armed');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );
  items.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  els.forEach((el) => {
    const raw = el.textContent || '';
    const m = raw.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseInt(num, 10);
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'expo.out',
          onUpdate: () => (el.textContent = `${pre}${Math.round(obj.v)}${post}`),
        }),
    });
  });
}

/* ------------------------------------------------------------------ */
/* Horizontal reel: pinned and scrubbed on large screens. On phones it */
/* stays a native scroll-snap row (CSS).                                */
/* ------------------------------------------------------------------ */
function initHReel() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    document.querySelectorAll<HTMLElement>('[data-hreel]').forEach((section) => {
      const track = section.querySelector<HTMLElement>('[data-hreel-track]');
      if (!track) return;
      section.classList.add('is-pinned');
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
      const bar = section.querySelector<HTMLElement>('[data-hreel-bar]');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      tl.to(track, { x: () => -dist(), ease: 'none' }, 0);
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
      // Cards tilt a little with the scroll direction
      const cards = track.querySelectorAll<HTMLElement>('[data-hreel-card]');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { rotate: i % 2 ? 3 : -3, y: i % 2 ? 30 : -10 },
          {
            rotate: i % 2 ? -2 : 2,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${dist()}`, scrub: 1 },
          },
        );
      });
      return () => section.classList.remove('is-pinned');
    });
  });
}

/* ------------------------------------------------------------------ */
/* Colour block grows to full bleed as it scrolls in                    */
/* ------------------------------------------------------------------ */
function initGrowIn() {
  document.querySelectorAll<HTMLElement>('[data-grow-in]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(0% 5% 0% 5% round 48px 48px 0px 0px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: 0.6 },
      },
    );
  });
}

function initParallax() {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amt = Math.min(20, parseFloat(el.dataset.parallax || '8'));
    gsap.fromTo(
      el,
      { yPercent: -amt },
      { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
  // Spin with scroll (stickers)
  document.querySelectorAll<HTMLElement>('[data-scroll-spin]').forEach((el) => {
    gsap.to(el, { rotate: 360, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1 } });
  });
}

/* ------------------------------------------------------------------ */
/* Marquees react to scroll velocity: skew + speed                       */
/* ------------------------------------------------------------------ */
function initMarquees() {
  const marqs = [...document.querySelectorAll<HTMLElement>('.marq')];
  if (!marqs.length) return;
  const skews = marqs.map((m) => m.querySelectorAll<HTMLElement>('.marq__skew'));
  const anims = () => marqs.flatMap((m) => m.querySelector('.marq__track')?.getAnimations() ?? []);
  let current: Animation[] = [];
  requestAnimationFrame(() => (current = anims()));
  let smooth = 0;
  gsap.ticker.add(() => {
    const v = lenis ? velocity : 0;
    smooth += (v - smooth) * 0.12;
    const skew = gsap.utils.clamp(-12, 12, smooth * 0.6);
    const rate = 1 + Math.min(4, Math.abs(smooth) * 0.08);
    skews.forEach((list) => list.forEach((s) => s.style.setProperty('--skew', `${-skew.toFixed(2)}deg`)));
    current.forEach((a) => (a.playbackRate = rate));
  });
}

/* ------------------------------------------------------------------ */
/* Header follows the colour of the section under it                     */
/* ------------------------------------------------------------------ */
export function initHeaderTheme() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const sections = [...document.querySelectorAll<HTMLElement>('main [data-theme], footer[data-theme]')];
  if (!sections.length) return;
  let ticking = false;
  const probe = () => {
    ticking = false;
    const y = header.getBoundingClientRect().height / 2 + 8;
    let theme = 'chalk';
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) theme = s.dataset.theme || theme;
    }
    if (header.dataset.over !== theme) header.dataset.over = theme;
  };
  probe();
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(probe); } }, { passive: true });
  window.addEventListener('resize', probe);
}

/* ------------------------------------------------------------------ */
/* Pointer: parallax shapes, peek label, magnetic CTAs                   */
/* ------------------------------------------------------------------ */
function initPointer() {
  if (!finePointer()) return;
  document.querySelectorAll<HTMLElement>('[data-pointer-zone]').forEach((zone) => {
    const layers = [...zone.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => ({
      x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' }),
      d: parseFloat(el.dataset.depth || '1'),
    }));
    zone.addEventListener('pointermove', (e) => {
      const r = zone.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => { l.x(nx * 40 * l.d); l.y(ny * 40 * l.d); });
    });
    zone.addEventListener('pointerleave', () => layers.forEach((l) => { l.x(0); l.y(0); }));
  });

  const targets = document.querySelectorAll<HTMLElement>('[data-peek]');
  if (targets.length) {
    const peek = document.createElement('div');
    peek.className = 'peek';
    peek.setAttribute('aria-hidden', 'true');
    document.body.appendChild(peek);
    let x = 0, y = 0, raf = 0;
    const move = () => { peek.style.setProperty('--px', `${x}px`); peek.style.setProperty('--py', `${y}px`); raf = 0; };
    window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(move); }, { passive: true });
    targets.forEach((t) => {
      t.addEventListener('pointerenter', () => { peek.textContent = t.dataset.peek || 'View'; peek.classList.add('is-on'); });
      t.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
    });
  }
}

export function initMagnetic() {
  if (reduced || !finePointer()) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.4);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ------------------------------------------------------------------ */
export function initMotion() {
  initHeaderTheme();
  if (!motionOn()) {
    document.querySelectorAll('[data-reveal], .kt--scroll, [data-reveal-lines]').forEach((el) => el.classList.add('is-in', 'is-armed'));
    return;
  }
  initReveals();
  initCounters();
  initHReel();
  initGrowIn();
  initParallax();
  initMarquees();
  initPointer();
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
          label.textContent = 'Copied!';
          setTimeout(() => (label.textContent = prev), 1800);
        }
        onCopy(email);
      } catch {
        /* clipboard blocked: the mailto link is still visible */
      }
    });
  });
}
