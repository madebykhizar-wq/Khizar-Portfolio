/**
 * "Play with me" around the reel (components/home/ToolPlay): the tool tiles
 * fall, bounce off the reel and each other, and can be dragged and thrown.
 * Loaded on the first click only.
 */
type Body = {
  el: HTMLElement;
  ox: number; oy: number; // resting centre, in area pixels
  x: number; y: number; vx: number; vy: number;
  a: number; va: number; // extra rotation, degrees
  r: number;
};

const GRAVITY = 2300; // px/s²
const BOUNCE = 0.5;
const MAX_V = 2600;

let bodies: Body[] = [];
let raf = 0;
let held: { b: Body; id: number; dx: number; dy: number; x: number; y: number; t: number; sx: number; sy: number } | null = null;
let stop: (() => void) | null = null;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function place(b: Body) {
  b.el.style.transform = `translate3d(${(b.x - b.ox).toFixed(1)}px, ${(b.y - b.oy).toFixed(1)}px, 0) rotate(${b.a.toFixed(1)}deg)`;
}

export function togglePlay(area: HTMLElement, btn: HTMLButtonElement) {
  if (stop) { stop(); return; }
  const label = btn.querySelector<HTMLElement>('[data-play-label]');
  const tiles = [...area.querySelectorAll<HTMLElement>('[data-play-tile]')].filter((el) => el.offsetWidth > 0);
  if (!tiles.length) return;

  area.classList.remove('is-return');
  area.classList.add('is-play');
  btn.setAttribute('aria-pressed', 'true');
  if (label) label.textContent = 'Put them back';

  const box = area.getBoundingClientRect();
  let W = box.width, H = box.height;
  const centre = (el: HTMLElement) => {
    const q = el.getBoundingClientRect();
    return [q.left + q.width / 2 - box.left, q.top + q.height / 2 - box.top];
  };
  bodies = tiles.map((el) => {
    const [x, y] = centre(el);
    el.style.transform = 'none';
    const [ox, oy] = centre(el);
    const b: Body = { el, ox, oy, x, y, vx: (Math.random() - 0.5) * 420, vy: -Math.random() * 420, a: 0, va: (Math.random() - 0.5) * 160, r: el.offsetWidth * 0.47 };
    place(b);
    return b;
  });

  // Solid blocks: the button, so tiles roll off it and it always stays reachable,
  // and on wide screens the reel. On phones the reel fills the width, so tiles pass in front.
  const wide = innerWidth >= 900;
  const reel = wide ? area.querySelector<HTMLElement>('.vreel__stage') : null;
  type Rect = { l: number; r: number; t: number; b: number };
  const rect = (el: HTMLElement): Rect => {
    const q = el.getBoundingClientRect(), h = area.getBoundingClientRect();
    return { l: q.left - h.left, r: q.right - h.left, t: q.top - h.top, b: q.bottom - h.top };
  };
  // The reel reaches up past the top, so no tile gets stuck on it.
  const measure = () => (reel ? [rect(btn), { ...rect(reel), t: -400 }] : [rect(btn)]);
  let solids = measure();
  // On wide screens the walls stay clear of the music and assistant buttons in the corners.
  const EDGE = 6, L = wide ? 78 : EDGE, R = wide ? 92 : EDGE;
  const ground = () => (wide ? H - EDGE : solids[0].t - 5);

  const step = (dt: number) => {
    for (const b of bodies) {
      if (held?.b === b) continue;
      b.vy += GRAVITY * dt;
      b.vx = clamp(b.vx, -MAX_V, MAX_V);
      b.vy = clamp(b.vy, -MAX_V, MAX_V);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += b.va * dt;
    }
    for (let i = 0; i < bodies.length; i++) {
      const p = bodies[i];
      for (let j = i + 1; j < bodies.length; j++) {
        const q = bodies[j];
        const dx = q.x - p.x, dy = q.y - p.y;
        const min = p.r + q.r;
        const d = Math.hypot(dx, dy) || 0.01;
        if (d >= min) continue;
        const nx = dx / d, ny = dy / d;
        const mp = held?.b === p ? 0 : 1, mq = held?.b === q ? 0 : 1;
        const m = mp + mq || 1;
        const push = (min - d) * 0.8;
        p.x -= nx * push * (mp / m); p.y -= ny * push * (mp / m);
        q.x += nx * push * (mq / m); q.y += ny * push * (mq / m);
        const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rel < 0) {
          const k = (-(1 + (rel < -90 ? BOUNCE : 0)) * rel) / m;
          p.vx -= nx * k * mp; p.vy -= ny * k * mp;
          q.vx += nx * k * mq; q.vy += ny * k * mq;
        }
      }
    }
    for (const b of bodies) {
      for (const o of solids) {
        if (held?.b === b) break;
        const cx = clamp(b.x, o.l, o.r), cy = clamp(b.y, o.t, o.b);
        let nx = b.x - cx, ny = b.y - cy;
        const d = Math.hypot(nx, ny);
        if (d >= b.r) continue;
        if (d) { nx /= d; ny /= d; b.x = cx + nx * b.r; b.y = cy + ny * b.r; }
        else {
          // Let go on top of a block: leave by the nearest side
          const out = [b.x - o.l, o.r - b.x, b.y - o.t, o.b - b.y];
          const k = out.indexOf(Math.min(...out));
          nx = [-1, 1, 0, 0][k]; ny = [0, 0, -1, 1][k];
          b.x += nx * 1400 * dt; b.y += ny * 1400 * dt;
        }
        const v = b.vx * nx + b.vy * ny;
        if (v < 0) { b.vx -= 1.4 * v * nx; b.vy -= 1.4 * v * ny; }
        if (ny < -0.9) b.vx += (b.x < (o.l + o.r) / 2 ? -1 : 1) * 260 * dt;
      }
      // Walls, ceiling, floor
      if (b.x < L + b.r) { b.x = L + b.r; b.vx = Math.abs(b.vx) * BOUNCE; }
      if (b.x > W - R - b.r) { b.x = W - R - b.r; b.vx = -Math.abs(b.vx) * BOUNCE; }
      if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * BOUNCE; }
      const floor = ground() - b.r;
      if (b.y > floor) {
        b.y = floor;
        b.vy = b.vy > 90 ? -b.vy * BOUNCE : 0;
        b.vx *= Math.exp(-4 * dt);
        // Roll, then settle upright
        const roll = (b.vx / b.r) * 57.3;
        b.va += (roll - b.va) * Math.min(1, 12 * dt);
        if (Math.abs(b.vx) < 40) { const up = Math.round(b.a / 360) * 360; b.a += (up - b.a) * Math.min(1, 5 * dt); }
      }
    }
  };

  let last = performance.now();
  const loop = (now: number) => {
    raf = 0;
    const dt = Math.min(0.034, (now - last) / 1000);
    last = now;
    for (let i = 0; i < 4; i++) step(dt / 4);
    bodies.forEach(place);
    if (!area.classList.contains('is-off')) raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  const find = (e: Event) => bodies.find((b) => b.el === (e.target as HTMLElement).closest?.('[data-play-tile]'));
  const at = (e: PointerEvent) => { const h = area.getBoundingClientRect(); return [e.clientX - h.left, e.clientY - h.top]; };
  const down = (e: PointerEvent) => {
    const b = find(e);
    if (!b || held || e.button > 0) return;
    e.preventDefault();
    const [x, y] = at(e);
    held = { b, id: e.pointerId, dx: b.x - x, dy: b.y - y, x, y, t: performance.now(), sx: x, sy: y };
    b.vx = b.vy = b.va = 0;
    b.el.classList.add('is-held');
    wake();
  };
  const move = (e: PointerEvent) => {
    if (!held || e.pointerId !== held.id) return;
    const [x, y] = at(e);
    const now = performance.now(), dt = Math.max(8, now - held.t) / 1000, b = held.b;
    b.vx = b.vx * 0.5 + ((x - held.x) / dt) * 0.5;
    b.vy = b.vy * 0.5 + ((y - held.y) / dt) * 0.5;
    b.x = clamp(x + held.dx, L + b.r, W - R - b.r);
    b.y = clamp(y + held.dy, b.r, ground() - b.r);
    held.x = x; held.y = y; held.t = now;
  };
  const up = (e: PointerEvent) => {
    if (!held || e.pointerId !== held.id) return;
    const { b, sx, sy, x, y, t } = held;
    if (Math.hypot(x - sx, y - sy) < 8) { b.vy = -1150; b.vx = (Math.random() - 0.5) * 500; b.va = (Math.random() - 0.5) * 900; }
    else if (performance.now() - t > 90) { b.vx = b.vy = 0; }
    else b.va = clamp(b.vx * 0.5, -720, 720);
    b.el.classList.remove('is-held');
    held = null;
  };

  // Resizing changes every resting place, so the tiles simply go home.
  const w0 = innerWidth;
  const resize = () => { if (innerWidth !== w0) stop?.(); else { const h = area.getBoundingClientRect(); W = h.width; H = h.height; solids = measure(); } };
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) requestAnimationFrame(() => { if (stop) wake(); }); }, { rootMargin: '80px' });

  area.addEventListener('pointerdown', down);
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  addEventListener('resize', resize, { passive: true });
  seen.observe(area);
  requestAnimationFrame(() => { solids = measure(); });
  wake();

  stop = () => {
    stop = null;
    held?.b.el.classList.remove('is-held');
    held = null;
    cancelAnimationFrame(raf);
    raf = 0;
    seen.disconnect();
    area.removeEventListener('pointerdown', down);
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', up);
    removeEventListener('pointercancel', up);
    removeEventListener('resize', resize);
    btn.setAttribute('aria-pressed', 'false');
    if (label) label.textContent = 'Play with me';
    area.classList.add('is-return');
    const mine = bodies;
    bodies = [];
    for (const b of mine) { b.a %= 360; place(b); }
    void area.offsetWidth;
    for (const b of mine) b.el.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
    setTimeout(() => {
      if (stop) return; // playing again already
      for (const b of mine) b.el.style.transform = '';
      area.classList.remove('is-play', 'is-return');
    }, 950);
  };
}
