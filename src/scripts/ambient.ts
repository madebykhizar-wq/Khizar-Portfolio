/**
 * Ambient background: a few large, very soft colour lights (vermilion, ochre,
 * cobalt) drifting slowly behind the light sections, plus one warm light that
 * eases towards the pointer. No texture, so it never competes with text.
 *
 * Drawn on a tiny canvas (1/10 of the viewport) and stretched with CSS blur,
 * so each frame is a handful of radial gradients. ~30 fps, paused while the
 * tab is hidden; reduced motion gets one still frame.
 */
const canvas = document.querySelector<HTMLCanvasElement>('[data-ambient]');
const ctx = canvas?.getContext('2d');

if (canvas && ctx) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const SCALE = 0.1;

  // Orbits in viewport fractions: centre, drift radius, speed, phase, size
  const lights = [
    { rgb: '228 71 42', a: 0.2, cx: 0.82, cy: 0.18, rx: 0.12, ry: 0.1, sp: 0.07, ph: 0, size: 0.55 },
    { rgb: '213 154 43', a: 0.2, cx: 0.15, cy: 0.75, rx: 0.14, ry: 0.12, sp: 0.05, ph: 2, size: 0.6 },
    { rgb: '48 73 209', a: 0.1, cx: 0.55, cy: 0.95, rx: 0.2, ry: 0.08, sp: 0.04, ph: 4, size: 0.5 },
  ];
  const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
  let w = 0, h = 0;

  const resize = () => {
    w = Math.max(16, Math.round(innerWidth * SCALE));
    h = Math.max(16, Math.round(innerHeight * SCALE));
    canvas.width = w; canvas.height = h;
  };

  const blob = (x: number, y: number, r: number, rgb: string, a: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgb(${rgb} / ${a})`);
    g.addColorStop(1, `rgb(${rgb} / 0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };

  const draw = (t: number) => {
    const s = t / 1000;
    const scroll = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    ctx.clearRect(0, 0, w, h);
    const m = Math.max(w, h);
    for (const l of lights) {
      const x = (l.cx + l.rx * Math.sin(s * l.sp * 6 + l.ph)) * w;
      // Lights drift upward a little as the page scrolls, for depth
      const y = (l.cy + l.ry * Math.cos(s * l.sp * 5 + l.ph) - scroll * 0.25) * h;
      blob(x, y, l.size * m, l.rgb, l.a);
    }
    blob(pointer.x * w, pointer.y * h, 0.32 * m, '228 71 42', finePointer ? 0.14 : 0.08);
  };

  let raf = 0, last = 0;
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (t - last < 33) return;
    last = t;
    if (!finePointer) {
      pointer.tx = 0.5 + 0.3 * Math.sin(t / 4200);
      pointer.ty = 0.45 + 0.25 * Math.cos(t / 5300);
    }
    draw(t);
  };
  const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  resize();
  draw(0);
  canvas.classList.add('is-ready');
  addEventListener('resize', () => { resize(); draw(performance.now()); }, { passive: true });
  if (finePointer) {
    addEventListener('pointermove', (e) => { pointer.tx = e.clientX / innerWidth; pointer.ty = e.clientY / innerHeight; }, { passive: true });
  }
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  start();
}
export {};
