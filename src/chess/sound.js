// short synthesized sounds, so there are no audio files to load
let ctx;

// call from a click, or the browser keeps audio blocked
export function unlockSound() {
  ctx ||= new AudioContext();
  ctx.resume();
}

const SOUNDS = {
  start: [
    [440, 0],
    [660, 0.1],
  ],
  move: [[220, 0]],
  capture: [
    [140, 0],
    [110, 0.04],
  ],
  castle: [
    [220, 0],
    [220, 0.12],
  ],
  promote: [
    [523, 0],
    [784, 0.08],
  ],
  check: [
    [880, 0],
    [660, 0.09],
  ],
  end: [
    [523, 0],
    [392, 0.15],
    [262, 0.3],
  ],
};

export function playSound(name) {
  if (!ctx) return;
  for (const [freq, delay] of SOUNDS[name]) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const t = ctx.currentTime + delay;
    o.type = "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.13);
  }
}
