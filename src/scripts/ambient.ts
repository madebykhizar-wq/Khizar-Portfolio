/**
 * Ambient "print-room" background: a halftone dot field drawn on one fixed
 * canvas behind the light sections. Slow ink waves move through the dots;
 * near the pointer the dots swell and pick up vermilion, like a loupe over
 * a printed sheet. On touch screens the loupe drifts on its own.
 *
 * Budget: ~30 fps, one path per colour per frame, DPR capped at 2, paused
 * while the tab is hidden. Reduced motion gets a single still frame.
 */
const canvas = document.querySelector<HTMLCanvasElement>('[data-ambient]');
const ctx = canvas?.getContext('2d');

if (canvas && ctx) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const css = getComputedStyle(document.documentElement);
  const stone = css.getPropertyValue('--stone').trim() || '#686155';
  const accent = css.getPropertyValue('--vermilion').trim() || '#e4472a';

  let w = 0, h = 0, dpr = 1, gap = 26;
  const lens = { x: -9999, y: -9999, tx: -9999, ty: -9999, r: 170 };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    gap = w < 700 ? 22 : 26;
    lens.r = w < 700 ? 120 : 170;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = (t: number) => {
    const s = t / 1000;
    // Parallax: the sheet slides at a fraction of the scroll speed
    const off = (window.scrollY * 0.12) % (gap * 2);
    lens.x += (lens.tx - lens.x) * 0.12;
    lens.y += (lens.ty - lens.y) * 0.12;
    if (!finePointer && !reduce) {
      lens.x = w * (0.5 + 0.38 * Math.sin(s * 0.23));
      lens.y = h * (0.5 + 0.32 * Math.sin(s * 0.31 + 1.2));
    }
    ctx.clearRect(0, 0, w, h);
    const base = new Path2D();
    const hot = new Path2D();
    const r2 = 2 * lens.r * lens.r;
    for (let row = -2, y = -off - gap; y < h + gap; row++, y += gap * 0.866) {
      const shift = row & 1 ? gap / 2 : 0;
      for (let x = shift - gap; x < w + gap; x += gap) {
        // Two crossing ink waves give the field its slow, irregular breathing
        const wave = 0.5 + 0.5 * Math.sin(x * 0.0065 + s * 0.35) * Math.cos((y + off) * 0.009 - s * 0.27);
        const dx = x - lens.x, dy = y - lens.y;
        const boost = Math.exp(-(dx * dx + dy * dy) / r2);
        const rad = 0.35 + wave * wave * 1.5 + boost * 2.6;
        if (rad < 0.45) continue;
        const p = boost > 0.35 ? hot : base;
        p.moveTo(x + rad, y);
        p.arc(x, y, rad, 0, Math.PI * 2);
      }
    }
    ctx.globalAlpha = 0.28; ctx.fillStyle = stone; ctx.fill(base);
    ctx.globalAlpha = 0.55; ctx.fillStyle = accent; ctx.fill(hot);
  };

  let raf = 0, last = 0;
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (t - last < 33) return; // ~30 fps is plenty for ambient motion
    last = t;
    draw(t);
  };
  const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  resize();
  draw(0);
  canvas.classList.add('is-ready');
  addEventListener('resize', () => { resize(); draw(performance.now()); }, { passive: true });
  if (finePointer) {
    addEventListener('pointermove', (e) => { lens.tx = e.clientX; lens.ty = e.clientY; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { lens.tx = lens.ty = -9999; });
  }
  if (reduce) addEventListener('scroll', () => draw(0), { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  start();
}
export {};
