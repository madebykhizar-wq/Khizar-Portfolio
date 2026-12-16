/**
 * Site-wide background music, generated live with the Web Audio API, so
 * there is no audio file to download and no licence to clear.
 *
 * Character: bold, confident, serious. 88 BPM in D minor: a sub-bass
 * pulse on every beat, a deep kick on 1 and 3, a soft closed hat, a dark
 * pad moving Dm → B♭ → Gm → A, and a sparse arpeggio every other bar.
 *
 * Behaviour
 * - Starts on page load. Browsers block sound until the visitor has
 *   interacted with the site, so if the first start is refused, it starts on
 *   the first tap, click or key press instead.
 * - The header button ([data-music-toggle]) turns it on and off. The choice is
 *   remembered (localStorage 'mbk-music'), so a visitor who turned it off is
 *   never surprised again on the next page.
 * - Pauses while the tab is hidden.
 */
const KEY = 'mbk-music';
const BPM = 88;
const BEAT = 60 / BPM;
const STEP = BEAT / 4; // 16th notes
const LOOKAHEAD = 0.12;

// D minor progression, one chord per bar (MIDI notes)
const CHORDS = [
  [50, 53, 57, 62], // Dm
  [46, 50, 53, 58], // B♭
  [43, 46, 50, 55], // Gm
  [45, 49, 52, 57], // A
];
const ROOTS = [26, 22, 19, 21]; // D1, B♭0, G0, A0 (an octave below the chord)
const ARP = [0, 2, 1, 3, 2, 1, 3, 2]; // chord-tone order for the arpeggio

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

/** Schedule one 16th-note step. 16 steps a bar, 4 bars a loop. */
function schedule(i: number, t: number) {
  const inBar = i % 16;
  const bar = Math.floor(i / 16) % 4;
  const chord = CHORDS[bar];
  if (inBar === 0) pad(t, chord);
  if (inBar === 0 || inBar === 8) kick(t);
  if (inBar % 4 === 0) bass(t, ROOTS[bar] + 12);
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
  if (!ctx) build();
  // A blocked context never settles resume(), so give it a moment and move on.
  try { await Promise.race([ctx!.resume(), new Promise((r) => setTimeout(r, 300))]); } catch {}
  if (ctx!.state !== 'running') return false;
  if (!playing) {
    playing = true;
    nextTime = ctx!.currentTime + 0.05;
    timer = window.setInterval(tick, 25);
  }
  const now = ctx!.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(0.32, now + 2.5);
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

export function initMusic() {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-music-toggle]')];
  let pref = readPref();
  const render = () => {
    buttons.forEach((b) => {
      b.setAttribute('aria-pressed', String(playing));
      b.dataset.state = playing ? 'on' : 'off';
      const label = b.querySelector('[data-music-label]');
      if (label) label.textContent = playing ? 'Sound on' : 'Sound off';
    });
  };

  // Start on the first gesture if the browser refused to start on load.
  const gestures = ['pointerdown', 'keydown', 'touchstart'] as const;
  const onGesture = async (e: Event) => {
    if ((e.target as HTMLElement | null)?.closest?.('[data-music-toggle]')) return; // the button handles itself
    gestures.forEach((g) => window.removeEventListener(g, onGesture, true));
    if (pref === 'on' && !playing) { await start(); render(); }
  };

  buttons.forEach((b) =>
    b.addEventListener('click', async () => {
      if (playing) { stop(); pref = 'off'; }
      else { pref = 'on'; await start(); }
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
  start().then(render);
}
