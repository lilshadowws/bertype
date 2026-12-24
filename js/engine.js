/* Typing rules and scoring. No DOM in here, so it can be tested with node.
 *
 * Scoring follows Monkeytype's definitions:
 *   wpm          characters in correctly typed words (plus their spaces) / 5 per minute
 *   raw          every character left on the page, right or wrong, / 5 per minute
 *   accuracy     correct key presses / all key presses (fixing a typo does not undo it)
 *   consistency  how even the per-second speed was, 0 to 100
 */
(function (root) {
  const MAX_EXTRA = 12;

  class Test {
    /* next: function returning a new target word. seconds: null for zen. */
    constructor({ next, seconds = null }) {
      this.next = next;
      this.seconds = seconds;
      this.words = [];
      this.i = 0;
      this.startedAt = null;
      this.lastKeyAt = null;
      this.over = false;
      this.good = 0;
      this.bad = 0;
      this.burst = [];      // characters typed in each second
      this.errors = [];     // wrong keys in each second
      this.timeline = [];   // {wpm, raw} at the end of each second
      this.fill(60);
    }

    fill(ahead) { while (this.words.length < this.i + ahead) this.words.push({ target: this.next(), typed: '' }); }

    get word() { return this.words[this.i]; }
    get running() { return this.startedAt !== null && !this.over; }
    elapsed(now) { return this.startedAt === null ? 0 : (now - this.startedAt) / 1000; }

    /* Returns false when the key had no effect. */
    key(ch, now) {
      if (this.over) return false;
      const w = this.word;
      if (ch === ' ' && w.typed === '') return false;
      if (this.startedAt === null) this.startedAt = now;
      this.lastKeyAt = now;

      const ok = ch === ' ' ? w.typed === w.target : w.target[w.typed.length] === ch;
      const sec = Math.floor(this.elapsed(now));
      ok ? this.good++ : this.bad++;
      if (!ok) this.errors[sec] = (this.errors[sec] || 0) + 1;

      if (ch === ' ') { this.i++; this.fill(60); }
      else if (w.typed.length < w.target.length + MAX_EXTRA) w.typed += ch;
      else return true;
      this.burst[sec] = (this.burst[sec] || 0) + 1;
      return true;
    }

    /* Backspace. Can step back into the previous word only if it has a mistake in it. */
    back(whole, now) {
      if (this.over) return false;
      if (now !== undefined) this.lastKeyAt = now;
      if (this.word.typed === '') {
        const prev = this.words[this.i - 1];
        if (!prev || prev.typed === prev.target) return false;
        this.i--;
        if (whole) prev.typed = '';
        return true;
      }
      this.word.typed = whole ? '' : this.word.typed.slice(0, -1);
      return true;
    }

    counts() {
      const c = { correct: 0, incorrect: 0, extra: 0, missed: 0, scored: 0, all: 0 };
      for (let n = 0; n <= this.i; n++) {
        const { target, typed } = this.words[n], done = n < this.i;
        for (let k = 0; k < typed.length; k++) {
          if (k >= target.length) c.extra++;
          else if (typed[k] === target[k]) c.correct++;
          else c.incorrect++;
        }
        c.all += typed.length;
        if (done) {
          c.all++;
          c.correct++;      // the space
          c.missed += Math.max(0, target.length - typed.length);
          if (typed === target) c.scored += typed.length + 1;
        } else if (target.startsWith(typed)) {
          c.scored += typed.length;   // unfinished last word, right so far
        }
      }
      return c;
    }

    speed(seconds) {
      if (!seconds) return { wpm: 0, raw: 0 };
      const c = this.counts(), f = 12 / seconds;
      return { wpm: c.scored * f, raw: c.all * f };
    }

    /* Call often. Records the per-second timeline; returns true once time is up. */
    tick(now) {
      if (!this.running) return false;
      const t = Math.min(this.elapsed(now), this.seconds || Infinity);
      while (this.timeline.length < Math.floor(t)) this.timeline.push(this.speed(this.timeline.length + 1));
      return this.seconds !== null && t >= this.seconds;
    }

    finish(now) {
      this.tick(now);
      const time = this.seconds === null ? this.elapsed(now) : Math.min(this.seconds, this.elapsed(now));
      this.over = true;

      const whole = Math.floor(time), tail = time - whole;
      const bursts = [];
      for (let s = 0; s < whole; s++) bursts.push((this.burst[s] || 0) * 12);
      const timeline = this.timeline.map((p, s) => ({ t: s + 1, ...p, burst: bursts[s], errors: this.errors[s] || 0 }));
      if (this.seconds === null && tail >= 0.5) {
        const b = (this.burst[whole] || 0) * 12 / tail;
        bursts.push(b);
        timeline.push({ t: time, ...this.speed(time), burst: b, errors: this.errors[whole] || 0 });
      }
      const keys = this.good + this.bad;
      return {
        ...this.speed(time),
        accuracy: keys ? this.good / keys * 100 : 0,
        consistency: consistency(bursts),
        counts: this.counts(),
        words: this.i,
        time,
        idle: this.lastKeyAt === null ? time : Math.max(0, time - this.elapsed(this.lastKeyAt)),
        timeline
      };
    }
  }

  /* Coefficient of variation mapped onto 0..100. */
  function consistency(values) {
    if (!values.length) return 0;
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    if (!mean) return 0;
    const cov = Math.sqrt(values.reduce((a, b) => a + (b - mean) * (b - mean), 0) / values.length) / mean;
    return 100 * (1 - Math.tanh(cov + Math.pow(cov, 3) / 3 + Math.pow(cov, 5) / 5));
  }

  const api = { Test, consistency };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(root, { Engine: api });
})(this);
