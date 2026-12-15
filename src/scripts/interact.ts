/**
 * Tactile layer: things that answer the hand.
 *
 * [data-tilt]      card tilts in 3D towards the pointer, with a moving glare
 *                  (--gx/--gy). On touch it presses in and the glare follows
 *                  the finger. Springs back on leave.
 * [data-drag]      horizontal strip (the reel) can be grabbed and thrown;
 *                  it keeps its CSS drift and adds the drag offset on top.
 *
 * Everything is skipped under reduced motion. (Magnetic buttons live in
 * motion.ts.)
 */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!reduce) {
  // ---- Tilt + glare -------------------------------------------------------
  for (const el of document.querySelectorAll<HTMLElement>('[data-tilt]')) {
    const max = Number(el.dataset.tilt) || 8;
    let raf = 0;
    const set = (e: PointerEvent, press: boolean) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        el.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`);
        el.style.setProperty('--press', press ? '0.975' : '1');
        el.classList.add('is-tilting');
      });
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--press', '1');
    };
    if (fine) {
      el.addEventListener('pointermove', (e) => set(e, false));
      el.addEventListener('pointerleave', reset);
    } else {
      el.addEventListener('pointerdown', (e) => set(e, true), { passive: true });
      el.addEventListener('pointerup', reset, { passive: true });
      el.addEventListener('pointercancel', reset, { passive: true });
    }
  }

  // ---- Drag to throw ------------------------------------------------------
  for (const el of document.querySelectorAll<HTMLElement>('[data-drag]')) {
    let x = 0, v = 0, down = false, lastX = 0, raf = 0;
    const apply = () => {
      const lim = innerWidth * 0.4; // the strip has spare copies for this much
      x = Math.max(-lim, Math.min(lim, x));
      el.style.setProperty('--drag', `${x.toFixed(1)}px`);
    };
    const glide = () => {
      v *= 0.94; x += v; apply();
      if (Math.abs(v) > 0.2) raf = requestAnimationFrame(glide);
    };
    el.addEventListener('pointerdown', (e) => {
      down = true; lastX = e.clientX; v = 0; cancelAnimationFrame(raf);
      el.classList.add('is-dragging');
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      v = dx; x += dx; apply();
    });
    const end = () => {
      if (!down) return;
      down = false; el.classList.remove('is-dragging');
      raf = requestAnimationFrame(glide);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
}
export {};
