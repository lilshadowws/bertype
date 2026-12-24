/* Four-channel-era sound: plain square waves and a little noise. Off until switched on. */
const Sound = (() => {
  let ctx = null, on = false;

  function tone(freq, at, length, volume) {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime + at;
    osc.type = 'square';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + length);
  }
  const play = fn => () => { if (on && ctx) { if (ctx.state === 'suspended') ctx.resume(); fn(); } };

  return {
    get on() { return on; },
    set(value) {
      on = value;
      if (on && !ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
    },
    key: play(() => tone(620 + Math.random() * 60, 0, 0.03, 0.025)),
    error: play(() => tone(130, 0, 0.08, 0.05)),
    /* The handheld's two power-on notes: timer values 0x783 and 0x7C1, i.e. 131072 / (2048 - n) Hz. */
    chime: play(() => { tone(1048.6, 0, 0.07, 0.06); tone(2080.5, 0.07, 0.9, 0.06); }),
    finish: play(() => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.08, 0.16, 0.05)))
  };
})();
