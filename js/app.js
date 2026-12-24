(() => {
  const $ = id => document.getElementById(id);
  const root = document.documentElement, body = document.body, input = $('input');
  const TIMES = [15, 30, 60, 120], LCDS = { atomic: 'lime', teal: 'teal', berry: 'berry', pocket: 'mono' };
  const SHELLS = ['purple', 'berry', 'teal', 'kiwi', 'blue', 'amber', 'smoke'];
  const CATS = Object.keys(Words.CATEGORIES);
  const genresOf = c => Object.keys(Words.CATEGORIES[c].genres || {});
  // Phones and tablets: by what the browser says it is, or because a finger is the main pointer
  // (which also catches iPads that call themselves Macs). Touch-screen laptops stay "desktop".
  const touch = !!(navigator.userAgentData && navigator.userAgentData.mobile) ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || matchMedia('(pointer: coarse)').matches;
  root.classList.toggle('phone', touch);

  /* ---------- saved settings ---------- */
  const store = {
    get(k, fallback) { try { return JSON.parse(localStorage.getItem('bertype.' + k)) ?? fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem('bertype.' + k, JSON.stringify(v)); } catch { /* private window */ } }
  };
  const cfg = { mode: 'time', seconds: 30, category: 'gaming', genres: {}, punctuation: false, numbers: false, shell: 'purple', lcd: 'atomic', sound: false, ...store.get('settings', {}) };
  if (!['time', 'zen'].includes(cfg.mode)) cfg.mode = 'time';
  if (!TIMES.includes(cfg.seconds)) cfg.seconds = 30;
  if (cfg.category === 'tech') cfg.category = 'coding';   // its name for a short while
  if (!CATS.includes(cfg.category)) cfg.category = CATS[0];
  // Genres switched on, per category. At first this was one list for gaming.
  const saved = Array.isArray(cfg.genres) ? { gaming: cfg.genres } : cfg.genres || {};
  if (Array.isArray(saved.tech) && !saved.coding) saved.coding = saved.tech.flatMap(g => g === 'coding' ? ['syntax', 'tools'] : g);
  cfg.genres = {};
  for (const c of CATS) {
    const on = genresOf(c).filter(g => Array.isArray(saved[c]) && saved[c].includes(g));
    cfg.genres[c] = on.length ? on : genresOf(c);
  }
  if (!LCDS[cfg.lcd]) cfg.lcd = 'atomic';
  if (!SHELLS.includes(cfg.shell)) cfg.shell = SHELLS[0];

  /* ---------- menu ---------- */
  const button = (attrs, label) => `<button type="button" ${attrs}>${label}</button>`;
  $('modes').innerHTML = button('data-mode="time"', 'timed') + button('data-mode="zen"', 'zen');
  $('times').innerHTML = TIMES.map(t => button(`data-seconds="${t}" aria-label="${t} seconds"`, t)).join('');
  $('extras').innerHTML = button('data-toggle="punctuation"', 'punctuation') + button('data-toggle="numbers"', 'numbers');

  $('cats').innerHTML = CATS.map(c => button(`data-cat="${c}"`, Words.CATEGORIES[c].label)).join('');
  const swatch = (kind, id, label) => button(`data-${kind}="${id}"`, `<i data-${kind === 'device' ? 'shell' : 'lcd'}="${id}"></i>${label}`);
  $('devices').innerHTML = SHELLS.map(s => swatch('device', s, s)).join('');
  $('screens').innerHTML = Object.entries(LCDS).map(([id, label]) => swatch('screen', id, label)).join('');
  function drawGenres() {
    if ($('genres').dataset.of === cfg.category || !genresOf(cfg.category).length) return;
    $('genres').dataset.of = cfg.category;
    $('genre-keys').innerHTML = genresOf(cfg.category).map(g => button(`data-genre="${g}"`, g)).join('');
  }

  function paint() {
    const press = (sel, on) => document.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', on(b.dataset)));
    press('[data-mode]', d => d.mode === cfg.mode);
    press('[data-seconds]', d => +d.seconds === cfg.seconds);
    press('[data-toggle]', d => cfg[d.toggle]);
    press('[data-cat]', d => d.cat === cfg.category);
    drawGenres();
    press('[data-genre]', d => cfg.genres[cfg.category].includes(d.genre));
    $('genres').classList.toggle('off', !genresOf(cfg.category).length);
    press('[data-device]', d => d.device === cfg.shell);
    press('[data-screen]', d => d.screen === cfg.lcd);
    root.dataset.lcd = cfg.lcd;
    root.dataset.shell = cfg.shell;
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--lo').trim();
    body.classList.toggle('code', cfg.punctuation && !!Words.CATEGORIES[cfg.category].code);
    body.classList.toggle('zen', cfg.mode === 'zen');
    $('b-a').lastElementChild.textContent = cfg.mode === 'zen' ? 'timed' : 'zen';
    $('b-select').lastElementChild.textContent = cfg.sound ? 'sound on' : 'sound off';
    $('b-select').setAttribute('aria-pressed', cfg.sound);
  }
  function set(change) {
    Object.assign(cfg, change);
    store.set('settings', cfg);
    paint();
  }
  /* Every genre starts switched on and each key toggles its own. The last one stays on. */
  function pickGenre(g) {
    const c = cfg.category, on = genresOf(c).filter(x => (x === g) !== cfg.genres[c].includes(x));
    if (on.length) change({ genres: { ...cfg.genres, [c]: on } });
    else $('genre-keys').querySelector(`[data-genre=${g}]`).animate([{ translate: '-3px 3px' }, { translate: '3px 3px' }, { translate: '0 3px' }], { duration: 70, iterations: 3 });
  }
  const change = c => { set(c); load(); };

  /* ---------- the test ---------- */
  let test, nodes, shift, clock, idleTimer, lastTargets = null;

  function load(repeat) {
    clearTimeout(clock);
    clearTimeout(idleTimer);
    const fresh = Words.generator(cfg.category, { ...cfg, genres: cfg.genres[cfg.category] });
    const queue = repeat ? repeat.slice() : [];
    test = new Engine.Test({ next: () => queue.shift() || fresh(), seconds: cfg.mode === 'zen' ? null : cfg.seconds });
    nodes = [];
    shift = 0;
    $('words').replaceChildren($('caret'));
    addNodes();
    slide(false);
    $('results').hidden = true;
    $('stage').hidden = false;
    body.classList.remove('finished');
    $('timer').textContent = cfg.mode === 'zen' ? '' : cfg.seconds;
    setTyping(false);
    syncInput();
    moveCaret(false);
    if (!touch) input.focus({ preventScroll: true });
  }

  function addNodes() {
    const frag = document.createDocumentFragment();
    for (let n = nodes.length; n < test.words.length; n++) {
      const el = document.createElement('div');
      el.className = 'word';
      nodes.push(el);
      drawWord(n);
      frag.append(el);
    }
    $('words').append(frag);
  }

  function drawWord(n) {
    const { target, typed } = test.words[n], el = nodes[n], len = Math.max(target.length, typed.length);
    while (el.children.length > len) el.lastChild.remove();
    while (el.children.length < len) el.append(document.createElement('span'));
    for (let k = 0; k < len; k++) {
      const s = el.children[k], extra = k >= target.length;
      s.textContent = extra ? typed[k] : target[k];
      s.className = extra ? 'extra' : k >= typed.length ? '' : typed[k] === target[k] ? 'ok' : 'bad';
    }
    el.classList.toggle('wrong', n < test.i && typed !== target);
  }

  function slide(animate) {
    const w = $('words');
    w.classList.toggle('still', !animate);
    w.style.transform = `translateY(${-shift}px)`;
    if (!animate) { void w.offsetHeight; w.classList.remove('still'); }
  }

  /* Put the caret at the typing position and keep the active line in the middle row. */
  function moveCaret(animate = true) {
    const el = nodes[test.i], k = test.word.typed.length, caret = $('caret');
    if (!el) return;
    const line = el.offsetHeight;
    const spot = el.children[k], last = el.lastElementChild;
    const x = el.offsetLeft + (spot ? spot.offsetLeft : last.offsetLeft + last.offsetWidth);
    caret.classList.toggle('still', !animate);
    caret.style.transform = `translate(${x}px, ${el.offsetTop}px)`;
    caret.classList.remove('blink');
    void caret.offsetWidth;
    caret.classList.add('blink');

    const want = Math.max(0, el.offsetTop - line);
    if (want !== shift) { shift = want; slide(animate); }
    if (shift > line * 12) trim(line);
  }

  /* Long zen runs: drop lines that scrolled away long ago, so the page never gets heavy. */
  function trim(line) {
    const cut = shift - line * 4;
    const gone = nodes.filter(n => n.isConnected && n.offsetTop < cut - 1);
    gone.forEach(n => n.remove());
    shift = Math.max(0, nodes[test.i].offsetTop - line);
    slide(false);
    moveCaret(false);
  }

  /* While typing, the handheld comes closer until its screen fills the window and only a thin frame of the shell is left.
   * CSS moves the parts. This works out how much bigger the words can get, by looking at the end position first. */
  let unpin;
  function zoom(smooth) {
    const stage = $('stage'), var_ = (k, v) => root.style.setProperty(k, v);
    clearTimeout(unpin);
    var_('--k', 1);
    var_('--dy', '0px');
    // Keep the width the words were laid out in, so no word changes line on the way.
    stage.style.width = smooth && !body.classList.contains('keyboard') ? stage.offsetWidth + 'px' : '';
    if (body.classList.contains('keyboard')) return body.classList.add('typing');   // that layout fills the screen already
    var_('--hw', -$('hardware').offsetHeight + 'px');
    var_('--brand', -$('brand').offsetHeight + 'px');
    body.classList.add('measure', 'typing');
    const lcd = $('lcd').getBoundingClientRect(), top = $('status').getBoundingClientRect().top, bottom = $('after').getBoundingClientRect().bottom;
    var_('--k', Math.max(1, Math.min(1.3, (lcd.width - 40) / stage.offsetWidth, (lcd.height - 16) / (bottom - top))).toFixed(3));
    var_('--dy', ((lcd.top + lcd.bottom - top - bottom) / 2).toFixed(1) + 'px');
    if (smooth) { body.classList.remove('typing'); void stage.offsetHeight; }
    body.classList.remove('measure');
    void stage.offsetHeight;
    body.classList.add('typing');
  }

  function setTyping(on) {
    if (on) { showTheme(false); zoom(true); }
    else if (body.classList.contains('typing')) {
      body.classList.remove('typing');
      unpin = setTimeout(() => { $('stage').style.width = ''; }, 600);
    }
    body.classList.remove('idle');
    // Everything except the words is switched off, not just faded.
    for (const id of ['menu', 'genres', 'carts', 'hardware']) $(id).inert = on;
  }

  function begin() {
    setTyping(true);
    const loop = () => {
      if (test.tick(performance.now())) return finish();
      if (test.seconds !== null) $('timer').textContent = Math.ceil(test.seconds - test.elapsed(performance.now()));
      clock = setTimeout(loop, 50);
    };
    loop();
  }

  function nudgeIdle() {
    body.classList.remove('idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => body.classList.toggle('idle', test.running), 2500);
  }

  function finish() {
    if (!test.running) return;
    clearTimeout(clock);
    clearTimeout(idleTimer);
    const r = test.finish(performance.now());
    lastTargets = test.words.map(w => w.target);
    setTyping(false);
    showResults(r);
    Sound.finish();
  }

  /* ---------- results ---------- */
  let shownAt = 0;
  function showResults(r) {
    const n = v => Math.round(v), zen = cfg.mode === 'zen';
    const picked = cfg.genres[cfg.category], genres = picked.length < genresOf(cfg.category).length ? picked : [];
    const key = ['best', cfg.mode, cfg.seconds, cfg.category, +cfg.punctuation, +cfg.numbers, ...genres].join('.');
    const best = store.get(key, store.get(key.replace('.coding.', '.tech.'), 0)), valid = !zen && r.accuracy >= 50 && r.idle < 7 && r.wpm > 0;
    if (valid && r.wpm > best) store.set(key, r.wpm);

    $('r-wpm').textContent = n(r.wpm);
    $('r-wpm').title = r.wpm.toFixed(2);
    $('r-acc').textContent = Math.floor(r.accuracy) + '%';
    $('r-acc').title = r.accuracy.toFixed(2) + '%';
    $('r-best').textContent = zen ? '' : !valid ? 'not counted as a high score' : r.wpm > best ? 'new high score!' : `high score ${n(best)}`;
    $('r-best').classList.toggle('new', valid && r.wpm > best);

    const c = r.counts, mins = Math.floor(r.time / 60), secs = n(r.time - mins * 60);
    const extras = ['punctuation', 'numbers'].filter(k => cfg[k]).join(', ');
    const rows = [
      ['test', `${zen ? 'zen' : 'timed ' + cfg.seconds}, ${Words.CATEGORIES[cfg.category].label}${genres.length ? ' (' + genres.join(', ') + ')' : ''}${extras ? ', ' + extras : ''}`],
      ['raw', n(r.raw)],
      ['consistency', n(r.consistency) + '%'],
      ['words', r.words],
      ['time', mins ? `${mins}m ${secs}s` : secs + 's'],
      ['right / wrong / extra / missed', [c.correct, c.incorrect, c.extra, c.missed].join(' / ')]
    ];
    $('stats').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('stage').hidden = true;
    $('results').hidden = false;
    body.classList.add('finished');
    Chart.show(r.timeline, `Speed over time. Finished at ${n(r.wpm)} words per minute, raw ${n(r.raw)}.`);
    shownAt = performance.now();
    $('results').focus({ preventScroll: true });   // not a button: a late space must not skip the results
  }

  /* ---------- typing ----------
   * The hidden input always holds one space plus the current word. Comparing its new value with
   * what we expect covers hardware keys, phone keyboards and ctrl+backspace the same way. */
  const PLAIN = { '’': "'", '‘': "'", '“': '"', '”': '"', '—': '-', '–': '-', '\u00a0': ' ' };
  function syncInput() {
    const v = ' ' + test.word.typed;
    if (input.value !== v) input.value = v;
    input.setSelectionRange(v.length, v.length);
  }

  input.addEventListener('input', e => {
    if (!$('results').hidden) return;
    const now = performance.now(), had = test.word.typed, at = test.i;
    const value = input.value.replace(/[’‘“”—–\u00a0]/g, c => PLAIN[c]);

    const wholeWord = /^delete.*(Word|Line)/.test(e.inputType || '');

    if (wholeWord || (!value.startsWith(' ') && had.startsWith(value.trim()))) {
      test.back(wholeWord || had !== '', now);
    } else {
      const next = value.startsWith(' ') ? value.slice(1) : value;
      let same = 0;
      while (same < had.length && had[same] === next[same]) same++;
      for (let k = had.length; k > same; k--) test.back(false, now);
      let mistake = false, typed = '';
      for (const ch of next.slice(same)) {
        const bad = test.bad;
        if (test.key(ch, now)) { typed = ch; mistake = test.bad > bad; }
      }
      if (typed) mistake ? Sound.error() : typed === ' ' ? Sound.space() : Sound.key();
    }

    if (test.running && !body.classList.contains('typing')) begin();
    addNodes();
    for (let n = Math.min(at, test.i); n <= Math.max(at, test.i); n++) drawWord(n);
    if (!e.isComposing || test.i !== at) syncInput();
    moveCaret();
    if (test.running) nudgeIdle();
  });
  input.addEventListener('compositionend', syncInput);
  for (const type of ['paste', 'drop']) input.addEventListener(type, e => e.preventDefault());

  /* ---------- keys ---------- */
  const cycle = (list, value, by) => list[(list.indexOf(value) + by + list.length) % list.length];
  const DIRS = {
    left: () => change({ category: cycle(CATS, cfg.category, -1) }),
    right: () => change({ category: cycle(CATS, cfg.category, 1) }),
    up: () => change({ mode: 'time', seconds: TIMES[Math.min(TIMES.length - 1, TIMES.indexOf(cfg.seconds) + 1)] }),
    down: () => change({ mode: 'time', seconds: TIMES[Math.max(0, TIMES.indexOf(cfg.seconds) - 1)] })
  };

  document.addEventListener('keydown', e => {
    $('caps').hidden = !(e.getModifierState && e.getModifierState('CapsLock'));
    $('boot').classList.add('done');
    if (e.isComposing) return;
    const results = !$('results').hidden, onButton = document.activeElement.tagName === 'BUTTON';

    if (!$('theme').hidden) {
      if (e.key === 'Escape') { e.preventDefault(); return showTheme(false, true); }
      if (e.key === 'Enter' || e.key === ' ' || e.key.startsWith('Arrow')) return;
      if (e.key.length === 1) showTheme(false);
    }
    if (e.key === 'Escape') { e.preventDefault(); return load(); }
    if (e.key === 'Enter' && !onButton) {
      e.preventDefault();
      if (results) { if (performance.now() - shownAt > 800) load(); }
      else if (cfg.mode === 'zen') finish();
      return;
    }
    if (e.key.startsWith('Arrow') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      if (!test.running) DIRS[e.key.slice(5).toLowerCase()]();
      return;
    }
    if (e.key === 'Home' || e.key === 'End') return e.preventDefault();
    // Typing always goes to the test, wherever the focus is.
    if (!results && document.activeElement !== input && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !(onButton && e.key === ' ')) {
      input.focus({ preventScroll: true });
      syncInput();
    }
  });
  document.addEventListener('keyup', e => { if (e.key === 'CapsLock') $('caps').hidden = !e.getModifierState('CapsLock'); });

  /* ---------- focus ---------- */
  let blurTimer;
  const away = () => {
    clearTimeout(blurTimer);
    blurTimer = setTimeout(() => {
      const f = document.hasFocus() && document.activeElement;
      body.classList.toggle('unfocused', f !== input && f !== $('restart') && f !== $('finish'));
    }, touch ? 0 : 400);
  };
  input.addEventListener('blur', away);
  input.addEventListener('focus', () => { clearTimeout(blurTimer); body.classList.remove('unfocused'); syncInput(); });
  if (touch) {
    // A tap reaches the input itself; just keep its text cursor at the end.
    input.addEventListener('click', syncInput);
    // Buttons beside the words must not take the focus, or the keyboard would close and reopen.
    $('after').addEventListener('mousedown', e => e.preventDefault());
    // iPhones only show pressed buttons on pages that listen for touches.
    document.addEventListener('touchstart', () => {}, { passive: true });
  } else $('view').addEventListener('pointerdown', e => { e.preventDefault(); input.focus({ preventScroll: true }); });

  /* ---------- clicks ---------- */
  document.addEventListener('pointerdown', e => { if (e.target.closest('button')) Sound.button(); });
  /* The theme menu sits on the screen, so the shell stays in sight while its colour changes. */
  function showTheme(open, back) {
    if ($('theme').hidden === !open) return;
    $('theme').hidden = !open;
    $('b-b').setAttribute('aria-expanded', open);
    if (open) $('devices').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
    else if (back) refocus();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!e.target.closest('#theme, #b-b')) showTheme(false);
    if (!b) return;
    const d = b.dataset;
    if (d.mode) change({ mode: d.mode });
    else if (d.seconds) change({ mode: 'time', seconds: +d.seconds });
    else if (d.toggle) change({ [d.toggle]: !cfg[d.toggle] });
    else if (d.cat) change({ category: d.cat });
    else if (d.genre) pickGenre(d.genre);
    else if (d.device) set({ shell: d.device });
    else if (d.screen) set({ lcd: d.screen });
    else if (d.dir) DIRS[d.dir]();
  });
  // Straight into the next test: a tap on these may open a phone's keyboard, as long as it happens right away.
  const go = words => { load(words); input.focus({ preventScroll: true }); };
  $('restart').onclick = $('again').onclick = () => go();
  $('same').onclick = () => go(lastTargets);
  $('b-start').onclick = () => load();
  $('finish').onclick = finish;
  $('b-a').onclick = () => change({ mode: cfg.mode === 'zen' ? 'time' : 'zen' });
  $('b-b').onclick = () => showTheme($('theme').hidden, true);
  $('theme-done').onclick = () => showTheme(false, true);
  $('b-select').onclick = () => { set({ sound: !cfg.sound }); Sound.set(cfg.sound); Sound.chime(); refocus(); };
  const refocus = () => { if (!touch && !$('stage').hidden) input.focus({ preventScroll: true }); };
  // A saved "sound on" can only start after the first press or key.
  for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { if (cfg.sound && !Sound.on) Sound.set(true); }, { once: true, capture: true });

  /* ---------- layout ---------- */
  /* The on-screen keyboard covers the page without resizing it, so media queries never notice.
   * Track the part that is really visible, and mark when a keyboard has taken a big bite out of it. */
  const vv = window.visualViewport, tallest = {};
  function fit() {
    if (vv && vv.scale > 1.05) return;   // pinch zoom, not a keyboard
    const height = vv ? vv.height : innerHeight, width = root.clientWidth;
    tallest[width] = Math.max(tallest[width] || 0, height, root.clientHeight);
    root.style.setProperty('--vh', height + 'px');
    root.style.setProperty('--top', (vv ? vv.offsetTop : 0) + 'px');
    const keyboard = touch && height < tallest[width] * 0.78;
    if (keyboard !== body.classList.contains('keyboard')) {
      const from = $('view').getBoundingClientRect();
      body.classList.toggle('keyboard', keyboard);
      if (test && test.running) zoom(false);
      glide(from, $('view').getBoundingClientRect());
    } else if (test && test.running) zoom(false);
  }
  /* Opening or closing the keyboard: grow or shrink into the new layout, with the words sliding from where they were. */
  function glide(from, to) {
    if (!from.width || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timing = { duration: 320, easing: 'cubic-bezier(.3, .7, .2, 1)' };
    $('shell').animate([{ scale: body.classList.contains('keyboard') ? 0.9 : 1.08 }, { scale: 1 }], timing);
    if (to.width) $('stage').animate([{ translate: `0 ${from.top - to.top}px` }, { translate: '0 0' }], timing);
  }
  fit();
  (vv || window).addEventListener('resize', fit);
  if (vv) vv.addEventListener('scroll', fit);
  const ro = new ResizeObserver(() => { if (!$('stage').hidden) moveCaret(false); });
  ro.observe($('view'));
  document.fonts.ready.then(() => moveCaret(false));

  /* ---------- power on ---------- */
  $('boot').innerHTML = [...'bertype'].map((c, i) => `<b style="--i:${i}">${c}</b>`).join('');
  $('boot').addEventListener('animationend', e => { if (e.target === $('boot')) $('boot').classList.add('done'); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) $('boot').classList.add('done');

  paint();
  load();
  if (touch) body.classList.add('unfocused');
})();
