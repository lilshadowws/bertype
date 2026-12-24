/* End-to-end checks in a real browser. Needs playwright: node e2e/browser.js [screenshot folder] */
const { chromium, devices } = require('playwright');
const assert = require('node:assert');
const path = require('node:path');
const url = 'file://' + path.join(__dirname, '..', 'index.html');
const out = process.argv[2];

async function open(browser, opts, before) {
  const page = await (await browser.newContext(opts)).newPage();
  if (before) await page.addInitScript(before);
  page.on('pageerror', e => { console.error('page error:', e.message); process.exitCode = 1; });
  await page.goto(url);
  await page.waitForTimeout(1600);
  page.words = () => page.$$eval('.word', w => w.map(x => x.textContent));
  page.shot = name => out && page.screenshot({ path: path.join(out, name + '.png') });
  // Distance from the caret to the letter that should be typed next.
  page.gap = async (word, letter) => {
    await page.waitForFunction(() => !document.getElementById('caret').getAnimations().some(a => a instanceof CSSTransition));
    return page.evaluate(([w, l]) => {
    const a = document.getElementById('caret').getBoundingClientRect(), b = document.querySelectorAll('.word')[w].children[l].getBoundingClientRect();
    return Math.abs(a.left - b.left) + Math.max(0, b.top - a.bottom, a.top - b.bottom);
  }, [word, letter]); };
  page.shown = sel => page.$eval(sel, e => !e.hidden);
  return page;
}

const checks = {
  async 'timed test'(b) {
    const p = await open(b, { viewport: { width: 1280, height: 760 } });
    await p.click('[data-seconds="15"]');
    const w = await p.words();
    await p.waitForTimeout(700);
    assert.equal(await p.textContent('#timer'), '15', 'timer waits for the first key');
    const t0 = Date.now();
    await p.keyboard.type(w[0] + ' ');
    assert.ok(await p.gap(1, 0) < 4, 'caret sits on the next letter');
    assert.equal(await p.$$eval('#menu, #genres, #carts, #hardware', e => e.every(x => x.inert)), true, 'menus are off while typing');
    await p.keyboard.press('ArrowRight');
    assert.equal(await p.textContent('.word .ok'), w[0][0], 'arrow keys do nothing mid-test');
    await p.keyboard.type(w[1] + ' ');
    for (let i = 2; Date.now() - t0 < 15200; i++) {
      await p.keyboard.type((i % 9 === 4 ? 'x' : '') + w[i % w.length] + ' ', { delay: 60 });
      if (i === 20) await p.shot('typing');
    }
    assert.ok(await p.shown('#results'));
    assert.ok(+(await p.textContent('#r-wpm')) > 20);
    await p.waitForTimeout(1000);
    await p.mouse.move(700, 250);
    await p.shot('results');
    await p.keyboard.press('Tab'); await p.keyboard.press('Enter');
    assert.ok(await p.shown('#stage'), 'tab then enter starts the next test');
  },

  async 'editing'(b) {
    const p = await open(b, { viewport: { width: 1024, height: 600 } });
    const w = await p.words();
    await p.keyboard.type(w[0][0] + '# ' );
    assert.equal(await p.$$eval('.word.wrong', e => e.length), 1);
    await p.keyboard.press('Backspace');
    assert.equal(await p.$$eval('.word.wrong', e => e.length), 0, 'backspace returns to a wrong word');
    await p.keyboard.press('Control+Backspace');
    assert.ok(await p.gap(0, 0) < 4, 'ctrl+backspace clears the word');
    await p.keyboard.type(w[0] + ' ');
    await p.keyboard.press('Backspace');
    assert.ok(await p.gap(1, 0) < 4, 'backspace does not return to a correct word');
    await p.keyboard.type('x'.repeat(60));
    assert.equal((await p.words())[1].length, w[1].length + 12, 'extra letters are capped');
    await p.shot('short-window');
    await p.keyboard.press('Tab');
    assert.equal(await p.evaluate(() => document.activeElement.id), 'restart');
    await p.keyboard.press('Enter');
    assert.equal(await p.$$eval('.word .ok, .word .bad', e => e.length), 0, 'tab then enter restarts');
    await p.evaluate(() => document.activeElement.blur());
    await p.waitForTimeout(700);
    assert.ok(await p.evaluate(() => document.body.classList.contains('unfocused')));
    const first = (await p.words())[0][0];
    await p.keyboard.type(first);
    assert.equal(await p.$$eval('.word .ok', e => e.length), 1, 'typing brings the focus back and keeps the key');
  },

  async 'zen'(b) {
    const p = await open(b, { viewport: { width: 1440, height: 900 } });
    await p.click('#b-a');
    await p.click('[data-cat="fiction"]');
    assert.equal(await p.textContent('#timer'), '');
    for (let r = 0; r < 260; r++) {   // long enough to drop old lines
      const next = await p.evaluate(() => {
        const c = [...document.querySelectorAll('.word')].find(w => !w.querySelector('.ok'));
        return c.textContent;
      });
      await p.keyboard.type(next + ' ');
    }
    const n = await p.$$eval('.word', e => e.length);
    assert.ok(n < 260, `old lines are dropped (${n} words on the page)`);
    await p.waitForTimeout(300);
    const at = await p.evaluate(() => {
      const c = document.getElementById('caret').getBoundingClientRect(), v = document.getElementById('view').getBoundingClientRect();
      return c.top > v.top && c.bottom < v.bottom;
    });
    assert.ok(at, 'caret stays in view');
    await p.waitForTimeout(2800);
    await p.shot('zen-idle');
    await p.keyboard.press('Shift+Enter');
    assert.ok(await p.shown('#results'));
    assert.equal(await p.textContent('#r-acc'), '100%');
    await p.waitForTimeout(300);
    await p.shot('zen-results');
  },

  async 'settings'(b) {
    const p = await open(b, { viewport: { width: 1920, height: 1080 } });
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowUp');
    await p.click('[data-toggle="punctuation"]');
    await p.click('#b-select');
    await p.reload(); await p.waitForTimeout(1500);
    const on = await p.$$eval('#menu [aria-pressed=true], #carts [aria-pressed=true]', e => e.map(x => x.textContent));
    assert.deepEqual(on, ['timed', '60', 'punctuation', 'coding'], 'settings survive a reload');
  },

  async 'theme menu'(b) {
    for (const opts of [{ viewport: { width: 1280, height: 760 } }, devices['iPhone 13'], devices['Galaxy S9+']]) {
      const phone = !!opts.isMobile, name = phone ? 'phone ' + opts.viewport.width : 'desktop';
      const p = await open(b, opts), press = s => phone ? p.tap(s) : p.click(s);
      const words = await p.words();
      await press('#b-b');
      const cut = await p.$eval('#theme', e => e.scrollHeight - e.clientHeight + Math.max(0, e.scrollWidth - e.clientWidth));
      assert.equal(cut, 0, name + ': the whole menu fits');
      const picked = () => p.evaluate(() => [document.documentElement.dataset.shell, document.documentElement.dataset.lcd]);
      const all = await p.$$eval('#devices button', e => e.map(b => b.dataset.device));
      assert.equal(all.length, 14);
      for (const c of all) {
        await press(`[data-device=${c}]`);
        assert.deepEqual(await picked(), [c, c], 'the matching screen comes along');
        await p.waitForTimeout(400);
        assert.equal(await p.$eval('#pcb', e => getComputedStyle(e).opacity !== '0'), all.indexOf(c) < 7, c + ': only clear frames show the board');
        await p.shot(`theme ${name} ${c}`);
      }
      const faces = await p.evaluate(() => ['#devices i', '#screens i'].map(s => new Set([...document.querySelectorAll(s)].map(e => getComputedStyle(e).backgroundImage + getComputedStyle(e).backgroundColor)).size));
      assert.deepEqual(faces, [14, 14], 'every swatch shows its own colours');
      await press('[data-screen=teal]');
      await press('[data-device=black]');
      assert.deepEqual(await picked(), ['black', 'teal'], 'a screen picked by hand stays');
      assert.deepEqual(await p.$$eval('#theme p b', e => e.map(x => x.textContent)), ['clear black', 'teal']);
      assert.deepEqual(await p.words(), words, 'choosing colours keeps the words');
      await press('#theme-done');
      assert.equal(await p.isVisible('#theme'), false);
      await press('#b-b');
      if (phone) await press('#b-start'); else await p.keyboard.type((await p.words())[0]);
      assert.equal(await p.isVisible('#theme'), false, 'typing or tapping elsewhere closes it');
      await p.reload();
      assert.deepEqual(await p.evaluate(() => [document.documentElement.dataset.shell, document.documentElement.dataset.lcd]), ['black', 'teal'], 'colours survive a reload');
      await p.evaluate(() => localStorage.setItem('bertype.settings', '{"shell":"amber","lcd":"pocket"}'));
      await p.reload();
      assert.deepEqual(await picked(), ['orange', 'black'], 'old choices carry over');
    }
  },

  async 'nothing moves when typing starts'(b) {
    for (const [width, height] of [[1280, 760], [700, 900]]) {
      const p = await open(b, { viewport: { width, height } });
      const look = () => p.evaluate(() => ['#shell', '#lcd', '#view', '#hardware', '.word'].map(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.width, r.height].join(); }));
      await p.waitForTimeout(300);
      const before = await look();
      await p.keyboard.type((await p.words())[0].slice(0, 2));
      for (const t of [50, 150, 600]) { await p.waitForTimeout(t); assert.deepEqual(await look(), before); }
      await p.shot('typing ' + width);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(100);
      assert.deepEqual((await look()).slice(0, 4), before.slice(0, 4));
    }
  },

  async 'genres'(b) {
    const p = await open(b, { viewport: { width: 1280, height: 760 } });
    const lit = () => p.$$eval('#genres [aria-pressed=true]', e => e.map(x => x.textContent));
    const only = async list => p.evaluate(l => {
      const ok = new Set([...l.flatMap(g => Words.CATEGORIES.gaming.genres[g]), ...Words.CATEGORIES.gaming.core, ...Words.GLUE]);
      return [...document.querySelectorAll('.word')].map(w => w.textContent).filter(w => !ok.has(w));
    }, list);
    const every = ['fps', 'rpg', 'survival', 'strategy', 'retro'];
    assert.deepEqual(await lit(), every, 'all genres are on by default');
    await p.shot('genres-all');
    for (const g of ['rpg', 'survival', 'strategy']) await p.click(`[data-genre=${g}]`);
    assert.deepEqual(await lit(), ['fps', 'retro']);
    assert.deepEqual(await only(['fps', 'retro']), []);
    await p.waitForTimeout(300);
    await p.shot('genres-two');
    await p.reload(); await p.waitForTimeout(1500);
    assert.deepEqual(await lit(), ['fps', 'retro'], 'genres survive a reload');
    const top = () => p.$eval('#carts', e => e.getBoundingClientRect().top), before = await top();
    await p.click('[data-cat=cars]');
    assert.deepEqual(await lit(), ['parts', 'driving', 'racing', 'garage', 'models']);
    await p.shot('cars');
    await p.click('[data-cat=everyday]');
    assert.deepEqual(await lit(), ['home', 'food', 'nature', 'travel', 'people', 'tech']);
    await p.shot('everyday');
    assert.equal(await top(), before, 'the category bar does not move');
    await p.click('[data-cat=gaming]');
    await p.click('[data-genre=fps]'); await p.click('[data-genre=retro]');
    assert.deepEqual(await lit(), ['retro'], 'the last genre stays on');
    await p.click('[data-cat=fiction]');
    const tales = ['fantasy', 'mystery', 'horror', 'romance', 'sci-fi', 'history'];
    assert.deepEqual(await lit(), tales, 'each category has its own genres');
    await p.shot('fiction');
    await p.click('[data-genre=horror]');
    await p.click('[data-cat=coding]');
    assert.deepEqual(await lit(), ['frontend', 'backend', 'sql', 'python', 'devops', 'systems']);
    await p.waitForTimeout(200); await p.shot('coding genres');
    await p.click('[data-cat=gaming]');
    assert.deepEqual(await lit(), ['retro']);
    await p.reload();
    await p.click('[data-cat=fiction]');
    assert.deepEqual(await lit(), tales.filter(g => g !== 'horror'), 'choices are kept per category');
    // Settings saved by the first version of this row: [] meant all, and racing still existed.
    for (const [saved, expected] of [['[]', every], ['["racing"]', every], ['["fps","racing"]', ['fps']]]) {
      await p.evaluate(g => localStorage.setItem('bertype.settings', `{"category":"gaming","genres":${g}}`), saved);
      await p.reload();
      assert.deepEqual(await lit(), expected, 'old settings ' + saved);
    }
    await p.evaluate(() => localStorage.setItem('bertype.settings', '{"category":"tech","genres":{"tech":["coding","hardware"]}}'));
    await p.reload();
    assert.equal(await p.textContent('#cats [aria-pressed=true]'), 'coding', 'tech is coding again');
    assert.equal((await lit()).length, 6, 'genres that no longer exist are ignored');
  },

  async 'coding'(b, device) {
    const p = await open(b, device ? devices[device] : { viewport: { width: 1280, height: 760 } });
    await p.click('[data-cat=coding]');
    await p.click('[data-toggle=punctuation]'); await p.click('[data-toggle=numbers]');
    const widest = await p.evaluate(() => {
      let over = -Infinity;
      for (let n = 0; n < 25; n++) {
        document.getElementById('b-start').click();
        for (const w of document.querySelectorAll('.word')) over = Math.max(over, w.offsetWidth - document.getElementById('view').offsetWidth);
      }
      return over;
    });
    assert.ok(widest < 0, 'every piece of code fits on a line: ' + widest);
    const w = await p.words();
    if (device) await p.tap('#view');
    await p.keyboard.type(w.slice(0, 12).join(' ') + ' ');
    assert.equal(await p.$$eval('.word .bad, .word .extra, .word.wrong', e => e.length), 0, 'symbols are accepted');
    await p.waitForTimeout(300);
    await p.shot('coding ' + (device || 'desktop'));
    await p.keyboard.press('Escape');
    await p.waitForTimeout(400);
    await p.shot('coding menu ' + (device || 'desktop'));
    for (const g of ['frontend', 'backend', 'python', 'devops', 'systems']) await p.click(`[data-genre=${g}]`);
    await p.click('[data-toggle=numbers]');
    await p.waitForTimeout(300);
    await p.shot('coding sql ' + (device || 'desktop'));
  },
  async 'coding on a small phone'(b) { await checks.coding(b, 'Galaxy S9+'); },

  /* Headless browsers have no on-screen keyboard, so stand in for the visible area it leaves. */
  async 'on-screen keyboard'(b) {
    const fake = () => {
      const v = new EventTarget();
      let left = null;
      Object.defineProperty(v, 'height', { get: () => left === null ? innerHeight : left });
      Object.assign(v, { offsetTop: 0, scale: 1 });
      Object.defineProperty(window, 'visualViewport', { value: v });
      window.keyboard = (height, top) => { left = height; v.offsetTop = top || 0; v.dispatchEvent(new Event('resize')); };
    };
    for (const [device, left, top] of [['iPhone 13', 330, 0], ['iPhone 13', 330, 60], ['Galaxy S9+', 300, 0], ['iPhone 13 landscape', 165, 0]]) {
      const p = await open(b, devices[device], fake), name = `${device}, ${left}px left`;
      const h = await p.evaluate(() => innerHeight);
      if (!device.includes('landscape')) assert.equal(await p.evaluate(() => document.body.classList.contains('keyboard')), false);
      await p.shot('open ' + device);
      await p.tap('#view');
      await p.evaluate(([l, t]) => keyboard(l, t), [left, top]);
      await p.keyboard.type((await p.words()).slice(0, 9).join(' ') + ' ');
      await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const box = id => document.getElementById(id).getBoundingClientRect(), v = box('view'), c = box('caret');
        return { top: v.top, bottom: v.bottom, lines: v.height / document.querySelector('.word').offsetHeight, caret: c.top >= v.top && c.bottom <= v.bottom, timer: box('timer').top };
      });
      assert.ok(r.top >= top && r.timer >= top && r.bottom <= top + left, `${name}: words sit above the keyboard ${JSON.stringify(r)}`);
      assert.ok(r.lines > 2.9 && r.caret, `${name}: three lines and the caret show ${JSON.stringify(r)}`);
      if (out) await p.screenshot({ path: path.join(out, `keyboard ${device} ${top}.png`), clip: { x: 0, y: top, width: p.viewportSize().width, height: left } });
      await p.evaluate(h => keyboard(h, 0), h);
      await p.keyboard.press('Escape');
      assert.ok(await p.isVisible('#carts'), name + ': menus return with the keyboard closed');
    }
  },

  async 'phone with a stylus'(b) {
    // Such phones report a fine pointer too; the browser's own name still gives them away.
    const p = await open(b, { viewport: { width: 384, height: 700 }, userAgent: devices['Galaxy S9+'].userAgent });
    assert.ok(await p.isVisible('#unfocused .touch'));
    const d = await open(b, { viewport: { width: 1280, height: 760 } });
    assert.equal(await d.evaluate(() => document.documentElement.classList.contains('phone')), false, 'a computer is not a phone');
  },

  async 'phone'(b, device = 'iPhone 13') {
    const p = await open(b, devices[device]);
    await p.shot(device + '');
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    const fits = await p.evaluate(() => {
      const v = document.getElementById('view').offsetHeight, line = document.querySelector('.word').offsetHeight;
      return { lines: v / line, cut: [...document.querySelectorAll('#lcd button')].filter(b => b.offsetWidth && b.scrollWidth > b.offsetWidth + 3).map(b => b.textContent) };
    });
    assert.ok(fits.lines > 2.9, 'three lines of words fit: ' + fits.lines);
    assert.deepEqual(fits.cut, [], 'no button label is cut off');
    for (const c of ['coding', 'everyday', 'cars', 'fiction', 'gaming']) {
      await p.tap(`[data-cat=${c}]`);
      await p.waitForTimeout(200);
      await p.shot(device + ' ' + c);
      const w = await p.$eval('#genre-keys', e => [e.scrollWidth, e.clientWidth]);
      // Narrow phones scroll the row sideways instead. The keys' invisible hit area sticks out 2px.
      if (device === 'iPhone 13') assert.ok(w[0] <= w[1] + 2, `${c} genres fit in one row ${w}`);
    }
    // The tap has to land on the input itself: phones ignore a focus() that comes before the finger lifts.
    const hit = await p.evaluate(() => {
      const r = document.getElementById('view').getBoundingClientRect(), i = document.getElementById('input');
      const at = (x, y) => document.elementFromPoint(r.left + r.width * x, r.top + r.height * y) === i;
      return { all: at(.05, .1) && at(.5, .5) && at(.95, .9), select: getComputedStyle(i).userSelect };
    });
    assert.deepEqual(hit, { all: true, select: 'text' }, 'a tap on the words lands on a text field that takes typing');
    await p.tap('#b-a');
    await p.tap('#view');
    await p.keyboard.type((await p.words())[0] + ' ');
    await p.waitForTimeout(3000);
    await p.shot(device + '-typing');
    await p.tap('#finish');
    await p.waitForTimeout(300);
    await p.shot(device + '-results');
    assert.ok(await p.shown('#results'));
    assert.ok(await p.evaluate(() => document.getElementById('again').getBoundingClientRect().bottom <= document.getElementById('results').getBoundingClientRect().bottom), 'next test button is in view');
    const focused = () => p.evaluate(() => document.activeElement.id);
    await p.tap('#again');
    assert.equal(await focused(), 'input', 'next test is ready to type');
    await p.keyboard.type((await p.words())[0].slice(0, 2));
    await p.touchscreen.tap(...await p.$eval('#view', e => { const r = e.getBoundingClientRect(); return [r.left + 3, r.top + 20]; }));
    await p.keyboard.type((await p.words())[0].slice(2));
    assert.equal(await p.$$eval('.word:nth-of-type(2) .bad, .word .bad', e => e.length), 0, 'tapping mid-word does not move the typing position');
    await p.waitForTimeout(2700);
    await p.tap('#restart');
    assert.equal(await focused(), 'input', 'restart keeps the keyboard open');
  },

  async 'small phone'(b) { await checks.phone(b, 'Galaxy S9+'); }
};

(async () => {
  const browser = await chromium.launch();
  await Promise.all(Object.entries(checks).map(async ([name, run]) => {
    try { await run(browser); console.log('ok   ' + name); }
    catch (e) { console.log('FAIL ' + name + '\n' + e.message); process.exitCode = 1; }
  }));
  await browser.close();
})();
