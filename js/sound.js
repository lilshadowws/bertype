/* Quiet sounds, made on the spot. Typing is a soft, muffled key tap: a very short puff of filtered
 * noise over a low bump, slightly different each time so it never drones. Off until switched on. */
const Sound = (() => {
  let ctx = null, out = null, noise = null, on = false;

  function start() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    out = ctx.createBiquadFilter();   // takes the edge off everything
    out.type = 'lowpass';
    out.frequency.value = 3200;
    const master = ctx.createGain();
    master.gain.value = 0.8;          // one knob for everything
    out.connect(master).connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function envelope(t, attack, length, volume) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(volume, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    g.connect(out);
    return g;
  }
  function puff(freq, length, volume) {
    const src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), t = ctx.currentTime;
    src.buffer = noise;
    band.type = 'bandpass';
    band.frequency.value = freq;
    band.Q.value = 0.8;
    src.connect(band).connect(envelope(t, 0.001, length, volume));
    src.start(t);
    src.stop(t + length);
  }
  function note(from, to, at, length, volume, type = 'sine', attack = 0.003) {
    const osc = ctx.createOscillator(), t = ctx.currentTime + at;
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + length);
    osc.connect(envelope(t, attack, length, volume));
    osc.start(t);
    osc.stop(t + length);
  }
  const vary = amount => 1 + (Math.random() - 0.5) * amount;
  const play = fn => () => { if (on && ctx) { if (ctx.state === 'suspended') ctx.resume(); fn(); } };

  return {
    get on() { return on; },
    set(value) { on = value; if (on && !ctx) start(); },
    key: play(() => { puff(1500 * vary(0.3), 0.022, 0.05 * vary(0.3)); note(190 * vary(0.1), 120, 0, 0.03, 0.02); }),
    space: play(() => { puff(950 * vary(0.2), 0.03, 0.055); note(140, 90, 0, 0.045, 0.025); }),
    error: play(() => note(170, 105, 0, 0.075, 0.034, 'sine', 0.006)),
    button: play(() => { puff(1100, 0.025, 0.055); note(160, 100, 0, 0.035, 0.025); }),
    /* The handheld's two power-on notes: timer values 0x783 and 0x7C1, i.e. 131072 / (2048 - n) Hz. */
    chime: play(() => { note(1048.6, 1048.6, 0.05, 0.09, 0.02, 'triangle'); note(2080.5, 2080.5, 0.12, 0.7, 0.02, 'triangle'); }),
    finish: play(() => [523, 784].forEach((f, i) => note(f, f, i * 0.1, 0.35, 0.025, 'triangle', 0.01)))
  };
})();
