const test = require('node:test');
const assert = require('node:assert');
const { Test, consistency } = require('../js/engine.js');
const { CATEGORIES, GAP, GLUE, pool, generator } = require('../js/words.js');

const make = (list, seconds) => { let n = 0; return new Test({ next: () => list[n++ % list.length], seconds }); };
const type = (t, s, from = 0, step = 100) => [...s].forEach((c, i) => t.key(c, from + i * step));

test('perfect typing: wpm equals raw, 100% accuracy', () => {
  const t = make(['cat', 'dog'], 15);
  type(t, 'cat dog cat ');
  const r = t.finish(15000);
  assert.ok(Math.abs(r.wpm - 9.6) < 1e-9);
  assert.equal(r.raw, r.wpm);
  assert.equal(r.accuracy, 100);
});

test('timer starts on the first key, not on load or on a stray space', () => {
  const t = make(['cat'], 15);
  assert.equal(t.key(' ', 500), false);
  assert.equal(t.startedAt, null);
  t.key('c', 9000);
  assert.equal(t.startedAt, 9000);
  assert.equal(t.tick(23999), false);
  assert.equal(t.tick(24000), true);
});

test('a word with a mistake scores nothing but counts towards raw', () => {
  const t = make(['cat', 'dog'], 60);
  type(t, 'cxt dog ');
  const r = t.finish(60000);
  assert.equal(r.wpm, 4 / 5);
  assert.equal(r.raw, 8 / 5);
  assert.equal(r.counts.incorrect, 1);
});

test('extra and missed letters are counted', () => {
  const t = make(['cat', 'horse'], 60);
  type(t, 'catty ho ');
  const { counts } = t.finish(60000);
  assert.equal(counts.extra, 2);
  assert.equal(counts.missed, 3);
});

test('fixing a typo restores wpm but not accuracy', () => {
  const t = make(['cat'], 60);
  type(t, 'cx');
  t.back();
  type(t, 'at ', 300);
  const r = t.finish(60000);
  assert.equal(r.wpm, 4 / 5);
  assert.equal(r.accuracy, 80);
});

test('backspace re-enters a wrong word but not a correct one', () => {
  const t = make(['cat', 'dog'], 60);
  type(t, 'cat ');
  assert.equal(t.back(), false);
  type(t, 'dxg ', 500);
  assert.equal(t.back(), true);
  assert.equal(t.i, 1);
  assert.equal(t.word.typed, 'dxg');
});

test('unfinished last word counts when right so far', () => {
  const t = make(['cat'], 60);
  type(t, 'ca');
  assert.equal(t.finish(60000).wpm, 2 / 5);
});

test('keys are ignored once the test is over', () => {
  const t = make(['cat'], 15);
  type(t, 'ca');
  t.finish(15000);
  assert.equal(t.key('t', 15001), false);
});

test('zen has no time limit and never runs out of words', () => {
  const t = make(['a'], null);
  for (let n = 0; n < 5000; n++) t.key(n % 2 ? ' ' : 'a', n * 100);
  assert.equal(t.tick(500000), false);
  assert.ok(t.words.length > t.i + 50);
  assert.ok(Math.abs(t.finish(500000).wpm - 120) < 0.1);
});

test('timeline has one point per second', () => {
  const t = make(['cat'], 15);
  type(t, 'cat ');
  const r = t.finish(15000);
  assert.equal(r.timeline.length, 15);
  assert.equal(r.timeline[0].burst, 48);
});

test('consistency: steady is 100, uneven is lower', () => {
  assert.equal(consistency([60, 60, 60]), 100);
  assert.ok(consistency([0, 120, 0, 120]) < 40);
});

test('every category yields clean, varied, typable words', () => {
  for (const [name, cat] of Object.entries(CATEGORIES)) {
    assert.ok(new Set(cat.words).size >= 600, name);
    assert.ok(cat.words.every(w => /^[a-z]+$/.test(w)), name);
    const next = generator(name, { punctuation: true, numbers: true });
    for (let n = 0; n < 2000; n++) assert.match(next(), /^[\x21-\x7e]+$/);
  }
});

test('no word comes back within the gap, even across restarts', () => {
  for (const name of Object.keys(CATEGORIES)) {
    const seen = [];
    for (let run = 0; run < 40; run++) {
      const next = generator(name);
      for (let n = 0; n < 100; n++) seen.push(next());
    }
    const last = new Map();
    seen.forEach((w, n) => { if (last.has(w)) assert.ok(n - last.get(w) > GAP, `${name}: ${w} after ${n - last.get(w)}`); last.set(w, n); });
  }
});

test('picked genres decide the words', () => {
  const having = Object.entries(CATEGORIES).filter(([, c]) => c.genres);
  assert.deepEqual(having.map(([n]) => n), ['gaming', 'coding', 'fiction', 'everyday', 'cars']);
  for (const [name, { genres, core, words }] of having) {
    const all = Object.keys(genres);
    assert.ok(all.length >= 5 && all.length <= 6 && core.length >= 100, name);
    assert.equal(pool(name, []).words, words);
    assert.equal(pool(name, all).words, words);
    for (const g of all) {
      assert.ok(genres[g].length >= 180 && genres[g].every(w => /^[a-z]+$/.test(w)), g);
      const next = generator(name, { genres: [g] });
      const allowed = new Set([...genres[g], ...core, ...GLUE]), seen = [];
      for (let n = 0; n < 1500; n++) { const w = next(); assert.ok(allowed.has(w), `${w} in ${g}`); seen.push(w); }
      seen.forEach((w, n) => assert.ok(!seen.slice(Math.max(0, n - GAP), n).includes(w), `${w} repeats too soon in ${g}`));
      assert.ok(seen.filter(w => genres[g].includes(w)).length > 850, `${g} words lead`);
    }
  }
  const two = pool('gaming', ['fps', 'rpg']).words;
  assert.ok(two.includes('sniper') && two.includes('paladin') && !two.includes('trebuchet'));
});

test('code uses names from the picked genres', () => {
  const next = generator('coding', { punctuation: true, genres: ['data'] });
  const code = Array.from({ length: 4000 }, next).join(' ');
  assert.match(code, /tensor|schema|dataset/);
  assert.doesNotMatch(code, /podcast|phishing|flexbox/);
});

test('coding with punctuation types like code', () => {
  const take = opts => { const next = generator('coding', opts); return Array.from({ length: 6000 }, next); };
  const code = take({ punctuation: true });
  assert.ok(CATEGORIES.coding.words.length >= 800);
  for (const w of code) {
    assert.match(w, /^[\x21-\x7e]+$/);
    assert.doesNotMatch(w, /[0-9]|--|\.\.\.|\{(vb|ab|AB|px)\}|undefined/, w);
    assert.ok(w.length <= 28, w);
  }
  const text = code.join(' ');
  for (const bit of ['const ', '=> ', '):', 'def ', 'SELECT ', '</div>']) assert.ok(text.includes(bit), bit);
  assert.match(take({ punctuation: true, numbers: true }).join(' '), /[0-9]px/);
  assert.ok(take({}).every(w => /^[a-z]+$/.test(w)), 'plain words without punctuation');
});
