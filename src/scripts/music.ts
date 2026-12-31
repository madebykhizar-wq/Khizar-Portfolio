/**
 * Site-wide background music, generated live with the Web Audio API, so
 * there is no audio file to download and no licence to clear.
 *
 * Character: bold, confident, serious. Three tracks (see TRACKS); the
 * visitor can switch with [data-music-next] or [data-music-track="n"],
 * and the choice is remembered (localStorage 'mbk-track').
 *
 * Behaviour
 * - Tries to start on page load. Browsers block sound until the visitor has
 *   interacted with the site, so if that is refused it keeps listening and
 *   starts on the first tap, click, key press or scroll that the browser
 *   accepts (on phones a tap only counts when the finger lifts, so we listen
 *   for touchend/pointerup/click too, and stop listening only once it plays).
 * - The header button ([data-music-toggle]) turns it on and off. The choice is
 *   remembered (localStorage 'mbk-music'), so a visitor who turned it off is
 *   never surprised again on the next page.
 * - Pauses while the tab is hidden.
 * - holdMusic(true) silences it while something else plays sound (the work
 *   reel); holdMusic(false) brings it back if the visitor had not turned it
 *   off. Turning the music on during a hold fires 'mbk:music-on', so the
 *   other player can stop.
 */
const KEY = 'mbk-music';
const TRACK_KEY = 'mbk-track';
const LOOKAHEAD = 0.12;
const VOLUME = 0.3;

/**
 * Three tracks to compare (the owner picks one; the header shows 01/03):
 *  1 Pulse: 88 BPM, D minor. The original: sub-bass pulse, kick on 1 and 3, dark pad, sparse arpeggio.
 *  2 Noir:  70 BPM, C minor. Cinematic: slow heavy kick, clap on 3, low drone, a lonely piano line.
 *  3 Drive: 116 BPM, A minor. Four-on-the-floor kick, offbeat bass, chord stabs, open hats.
 */
interface Track { name: string; bpm: number; chords: number[][]; roots: number[]; }
export const TRACKS: Track[] = [
  { name: 'Pulse', bpm: 88, chords: [[50, 53, 57, 62], [46, 50, 53, 58], [43, 46, 50, 55], [45, 49, 52, 57]], roots: [26, 22, 19, 21] },
  { name: 'Noir', bpm: 70, chords: [[48, 51, 55, 60], [44, 48, 51, 56], [39, 43, 46, 51], [43, 47, 50, 55]], roots: [24, 20, 27, 19] },
  { name: 'Drive', bpm: 116, chords: [[57, 60, 64, 69], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]], roots: [21, 17, 24, 19] },
];
const ARP = [0, 2, 1, 3, 2, 1, 3, 2]; // chord-tone order for the arpeggio
const NOIR_MELODY = [3, -1, 2, -1, 1, -1, -1, 0]; // chord-tone index per eighth, -1 = rest

let track = 0;
let BEAT = 60 / TRACKS[0].bpm;
let STEP = BEAT / 4; // 16th notes
const setTiming = () => { BEAT = 60 / TRACKS[track].bpm; STEP = BEAT / 4; };

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

type State = 'on' | 'off';
const readPref = (): State => {
  try { return localStorage.getItem(KEY) === 'off' ? 'off' : 'on'; } catch { return 'on'; }
};
const savePref = (s: State) => { try { localStorage.setItem(KEY, s); } catch {} };

let ctx: AudioContext | null = null;
let master: GainNode;
let padBus: GainNode;
let noise: AudioBuffer;
let nextTime = 0;
let step = 0;
let timer = 0;
let playing = false;
let pref: State = 'on';
let held = false;
let render = () => {};

function build() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.ratio.value = 4;
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(comp).connect(ctx.destination);

  // Pad bus with a slow, breathing low-pass filter
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 900;
  padFilter.Q.value = 0.7;
  const lfo = ctx.createOscillator();
  const lfoAmt = ctx.createGain();
  lfo.frequency.value = 0.07;
  lfoAmt.gain.value = 450;
  lfo.connect(lfoAmt).connect(padFilter.frequency);
  lfo.start();
  padBus = ctx.createGain();
  padBus.gain.value = 0.22;
  padBus.connect(padFilter).connect(master);

  // One second of white noise for the hats
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}

function kick(t: number) {
  const o = ctx!.createOscillator();
  const g = ctx!.createGain();
  o.frequency.setValueAtTime(110, t);
  o.frequency.exponentialRampToValueAtTime(38, t + 0.22);
  g.gain.setValueAtTime(0.9, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + 0.5);
}

function hat(t: number, level: number) {
  const s = ctx!.createBufferSource();
  s.buffer = noise;
  const f = ctx!.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = 7000;
  const g = ctx!.createGain();
  g.gain.setValueAtTime(level, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  s.connect(f).connect(g).connect(master);
  s.start(t);
  s.stop(t + 0.06);
}

function bass(t: number, midi: number) {
  const o = ctx!.createOscillator();
  o.type = 'sawtooth';
  o.frequency.value = hz(midi);
  const f = ctx!.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(420, t);
  f.frequency.exponentialRampToValueAtTime(90, t + BEAT * 0.9);
  const g = ctx!.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t + BEAT * 0.95);
  o.connect(f).connect(g).connect(master);
  o.start(t);
  o.stop(t + BEAT);
}

function pad(t: number, notes: number[]) {
  const len = BEAT * 4;
  for (const n of notes) {
    for (const detune of [-7, 7]) {
      const o = ctx!.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = hz(n);
      o.detune.value = detune;
      const g = ctx!.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.6);
      g.gain.setValueAtTime(0.06, t + len - 0.5);
      g.gain.linearRampToValueAtTime(0.0001, t + len + 0.2);
      o.connect(g).connect(padBus);
      o.start(t);
      o.stop(t + len + 0.3);
    }
  }
}

function pluck(t: number, midi: number) {
  const o = ctx!.createOscillator();
  o.type = 'triangle';
  o.frequency.value = hz(midi + 12);
  const g = ctx!.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + STEP * 1.8);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + STEP * 2);
}

function clap(t: number, level: number) {
  for (const off of [0, 0.012, 0.024]) {
    const s = ctx!.createBufferSource();
    s.buffer = noise;
    const f = ctx!.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1400;
    f.Q.value = 0.9;
    const g = ctx!.createGain();
    g.gain.setValueAtTime(level, t + off);
    g.gain.exponentialRampToValueAtTime(0.001, t + off + (off === 0.024 ? 0.22 : 0.03));
    s.connect(f).connect(g).connect(master);
    s.start(t + off);
    s.stop(t + off + 0.25);
  }
}

function openHat(t: number, level: number) {
  const s = ctx!.createBufferSource();
  s.buffer = noise;
  const f = ctx!.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = 6000;
  const g = ctx!.createGain();
  g.gain.setValueAtTime(level, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
  s.connect(f).connect(g).connect(master);
  s.start(t);
  s.stop(t + 0.25);
}

/** Felt-piano-ish note: sine body plus a quieter octave, long decay. */
function keys(t: number, midi: number, level = 0.12) {
  for (const [mult, amt] of [[1, 1], [2, 0.35]] as const) {
    const o = ctx!.createOscillator();
    o.type = mult === 1 ? 'sine' : 'triangle';
    o.frequency.value = hz(midi) * mult;
    const g = ctx!.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level * amt, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 1.9);
  }
}

/** Short filtered chord stab. */
function stab(t: number, notes: number[]) {
  const f = ctx!.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(2200, t);
  f.frequency.exponentialRampToValueAtTime(500, t + 0.25);
  const g = ctx!.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.07, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
  f.connect(g).connect(master);
  for (const n of notes) {
    const o = ctx!.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = hz(n);
    o.connect(f);
    o.start(t);
    o.stop(t + 0.32);
  }
}

/** Schedule one 16th-note step. 16 steps a bar, 4 bars a loop. */
function schedule(i: number, t: number) {
  const inBar = i % 16;
  const bar = Math.floor(i / 16) % 4;
  const { chords, roots } = TRACKS[track];
  const chord = chords[bar];
  if (track === 1) {
    // Noir
    if (inBar === 0) { pad(t, chord); bass(t, roots[bar] + 12); }
    if (inBar === 0 || inBar === 10) kick(t);
    if (inBar === 8) clap(t, 0.12);
    if (inBar % 4 === 2) hat(t, 0.025);
    const m = NOIR_MELODY[(inBar / 2) | 0];
    if (inBar % 2 === 0 && m >= 0 && (bar !== 3 || inBar < 8)) keys(t, chord[m] + 12);
    return;
  }
  if (track === 2) {
    // Drive
    if (inBar === 0) pad(t, chord);
    if (inBar % 4 === 0) kick(t);
    if (inBar % 4 === 2) { bass(t, roots[bar] + 12); openHat(t, 0.035); }
    if (inBar === 4 || inBar === 12) clap(t, 0.09);
    if (inBar % 2 === 1) hat(t, 0.02);
    if (inBar === 6 || inBar === 14) stab(t, chord);
    if (bar % 2 === 1 && inBar % 2 === 0) pluck(t, chord[ARP[(inBar / 2) % ARP.length]]);
    return;
  }
  // Pulse (original)
  if (inBar === 0) pad(t, chord);
  if (inBar === 0 || inBar === 8) kick(t);
  if (inBar % 4 === 0) bass(t, roots[bar] + 12);
  if (inBar % 4 === 2) hat(t, 0.05);
  if (inBar % 2 === 1) hat(t, 0.015);
  // Arpeggio on bars 2 and 4 of the loop, eighth notes
  if ((bar === 1 || bar === 3) && inBar % 2 === 0) pluck(t, chord[ARP[(inBar / 2) % ARP.length]]);
}

function tick() {
  if (!ctx) return;
  while (nextTime < ctx.currentTime + LOOKAHEAD) {
    schedule(step, nextTime);
    nextTime += STEP;
    step++;
  }
}

async function start(): Promise<boolean> {
  if (held) return false;
  if (!ctx) build();
  // A blocked context never settles resume(), so give it a moment and move on.
  try { await Promise.race([ctx!.resume(), new Promise((r) => setTimeout(r, 300))]); } catch {}
  if (held || ctx!.state !== 'running') return false;
  if (!playing) {
    playing = true;
    nextTime = ctx!.currentTime + 0.05;
    timer = window.setInterval(tick, 25);
  }
  const now = ctx!.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(VOLUME, now + 2.5); // background level, raised a little from 0.2
  return true;
}

function stop() {
  if (!ctx || !playing) return;
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(0, now + 0.4);
  window.clearInterval(timer);
  playing = false;
  window.setTimeout(() => { if (!playing) ctx?.suspend(); }, 500);
}

function readTrack() {
  try { const n = parseInt(localStorage.getItem(TRACK_KEY) || '0', 10); return n >= 0 && n < TRACKS.length ? n : 0; } catch { return 0; }
}

/** Silence the music while another player has sound; the saved choice is untouched. */
export function holdMusic(on: boolean) {
  if (on === held) return;
  held = on;
  if (on) stop();
  else if (pref === 'on' && !document.hidden) start().then(render);
  render();
}
/** The visitor asked for the site music while it was held: that wins. */
function takeOver() {
  if (!held) return;
  held = false;
  document.dispatchEvent(new CustomEvent('mbk:music-on'));
}

/** Switch track on the next 16th, so the change is immediate but on the grid. */
function setTrack(n: number) {
  track = ((n % TRACKS.length) + TRACKS.length) % TRACKS.length;
  setTiming();
  step = 0;
  try { localStorage.setItem(TRACK_KEY, String(track)); } catch {}
}

export function initMusic() {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-music-toggle]')];
  const nexts = [...document.querySelectorAll<HTMLButtonElement>('[data-music-next]')];
  const picks = [...document.querySelectorAll<HTMLButtonElement>('[data-music-track]')];
  pref = readPref();
  track = readTrack();
  setTiming();
  render = () => {
    buttons.forEach((b) => {
      b.setAttribute('aria-pressed', String(playing));
      b.dataset.state = playing ? 'on' : 'off';
    });
    const label = `${String(track + 1).padStart(2, '0')}/${String(TRACKS.length).padStart(2, '0')}`;
    nexts.forEach((b) => {
      const t = b.querySelector('[data-music-label]');
      if (t) t.textContent = label;
      b.setAttribute('aria-label', `Next music track. Now playing ${track + 1} of ${TRACKS.length}: ${TRACKS[track].name}`);
    });
    picks.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.musicTrack) === track)));
  };
  const choose = async (n: number) => {
    setTrack(n);
    pref = 'on';
    takeOver();
    savePref(pref);
    if (!playing) await start();
    render();
  };
  nexts.forEach((b) => b.addEventListener('click', () => choose(track + 1)));
  picks.forEach((b) => b.addEventListener('click', () => choose(Number(b.dataset.musicTrack))));

  // Start on the first gesture the browser accepts if it refused to start on
  // load. Several events, because which ones count as "user activation"
  // differs by browser and device (a phone tap counts on touchend/pointerup/
  // click, not touchstart). Scroll and wheel usually do not count, but trying
  // them costs nothing. Keep listening until the music is actually playing.
  const gestures = ['pointerdown', 'pointerup', 'mousedown', 'touchend', 'click', 'keydown', 'wheel', 'scroll'] as const;
  const unlisten = () => gestures.forEach((g) => window.removeEventListener(g, onGesture, true));
  let trying = false;
  async function onGesture(e: Event) {
    if (pref === 'off' || playing) { unlisten(); return; }
    if ((e.target as HTMLElement | null)?.closest?.('[data-music-toggle],[data-music-next],[data-music-track]')) return; // the button handles itself
    if (trying || held) return;
    trying = true;
    const ok = await start();
    trying = false;
    if (ok) { unlisten(); render(); }
  }

  buttons.forEach((b) =>
    b.addEventListener('click', async () => {
      if (playing) { stop(); pref = 'off'; unlisten(); }
      else { pref = 'on'; takeOver(); await start(); }
      savePref(pref);
      render();
    }),
  );

  document.addEventListener('visibilitychange', () => {
    if (!ctx || pref === 'off') return;
    if (document.hidden) stop();
    else start().then(render);
  });

  render();
  if (pref === 'off') return;
  // Listen for the first gesture straight away; if autoplay works it is a no-op.
  gestures.forEach((g) => window.addEventListener(g, onGesture, { capture: true, passive: true }));
  start().then((ok) => { if (ok) unlisten(); render(); });
}
