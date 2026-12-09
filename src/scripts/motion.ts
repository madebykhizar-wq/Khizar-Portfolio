/**
 * Lightweight motion layer.
 * - Reveals use IntersectionObserver + CSS transitions (no library).
 * - GSAP/ScrollTrigger is loaded on demand only for scrubbed effects
 *   ([data-scrub], [data-parallax]) and never for reduced-motion users.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-lines]');
  if (!('IntersectionObserver' in window) || reduced) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  els.forEach((el) => {
    // Anything already in view on load reveals immediately (no flash on LCP)
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      requestAnimationFrame(() => el.classList.add('is-in'));
    } else io.observe(el);
  });
}

export async function initScrubbed() {
  if (reduced) return;
  const scrub = document.querySelectorAll<HTMLElement>('[data-scrub]');
  const parallax = document.querySelectorAll<HTMLElement>('[data-parallax]');
  if (!scrub.length && !parallax.length) return;
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);

  // SVG line drawing tied to scroll position
  scrub.forEach((root) => {
    const paths = root.querySelectorAll<SVGGeometryElement>('[data-draw]');
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(p, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top 75%', end: 'bottom 60%', scrub: 0.6 },
      });
    });
    const steps = root.querySelectorAll<HTMLElement>('[data-step]');
    steps.forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 70%',
        onEnter: () => step.classList.add('is-active'),
        onLeaveBack: () => step.classList.remove('is-active'),
      });
    });
  });

  parallax.forEach((el) => {
    const amount = Number(el.dataset.parallax || 10);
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

/** Magnetic hover for elements with [data-magnetic] (pointer devices only). */
export function initMagnetic() {
  if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = 0.25;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}
