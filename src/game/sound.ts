/** All sound effects are synthesised in the browser — no audio files. */
let ctx: AudioContext | null = null;
let muted = false;
export const setMuted = (m: boolean) => { muted = m; };

function ac(): AudioContext | null {
  if (muted || typeof window === "undefined") return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch { return null; }
}
function tone(freq: number, dur: number, type: OscillatorType = "square", vol = 0.06, delay = 0, slideTo?: number) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + delay;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur: number, vol = 0.08, from = 400, to = 4000) {
  const c = ac(); if (!c) return;
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime;
  src.buffer = buf; f.type = "bandpass"; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination); src.start(t);
}
function hairWhip() {
  // Original synthetic manga-style hair lash: a fast airy sweep followed by a sharp crack.
  noise(0.34, 0.12, 5200, 260);
  noise(0.09, 0.1, 1800, 6200);
  tone(145, 0.16, "sawtooth", 0.075, 0.12, 48);
  tone(920, 0.045, "square", 0.035, 0.13, 260);
}
export const sfx = {
  click: () => tone(520, 0.07, "square", 0.04),
  whoosh: () => noise(0.45, 0.07, 300, 5000),
  impact: () => { tone(110, 0.3, "sawtooth", 0.1, 0, 40); noise(0.2, 0.1, 2000, 200); },
  collect: () => [660, 880, 1320].forEach((f, i) => tone(f, 0.12, "triangle", 0.07, i * 0.07)),
  right: () => [523, 659, 784].forEach((f, i) => tone(f, 0.14, "triangle", 0.07, i * 0.09)),
  wrong: () => { tone(200, 0.35, "sawtooth", 0.09, 0, 70); noise(0.5, 0.09, 5000, 500); },
  yukakoWhip: hairWhip,
  lock: () => { tone(160, 0.1, "square", 0.06); tone(120, 0.16, "square", 0.06, 0.11); },
  snap: () => tone(880, 0.06, "triangle", 0.06),
  fanfare: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.2, "triangle", 0.07, i * 0.13)),
  chime: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.6, "sine", 0.05, i * 0.25)),
};
