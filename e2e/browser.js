/* End-to-end checks in a real browser. Needs playwright: node e2e/browser.js [screenshot folder] */
const { chromium, devices } = require('playwright');
const assert = require('node:assert');
const path = require('node:path');
const url = 'file://' + path.join(__dirname, '..', 'index.html');
const out = process.argv[2];

async function open(browser, opts) {
  const page = await (await browser.newContext(opts)).newPage();
  page.on('pageerror', e => { console.error('page error:', e.message); process.exitCode = 1; });
  await page.goto(url);
  await page.waitForTimeout(1600);
  page.words = () => page.$$eval('.word', w => w.map(x => x.textContent));
  page.shot = name => out && page.screenshot({ path: path.join(out, name + '.png') });
  // Distance from the caret to the letter that should be typed next.
  page.gap = async (word, letter) => { await page.waitForTimeout(200); return page.evaluate(([w, l]) => {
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
    await p.keyboard.type(w[0] + ' ' + w[1].slice(0, 2));
    assert.ok(await p.gap(1, 2) < 4, 'caret sits on the next letter');
    assert.equal(await p.$$eval('#menu, #carts, #hardware', e => e.every(x => x.inert)), true, 'menus are off while typing');
    await p.keyboard.press('ArrowRight');
    assert.equal(await p.textContent('.word .ok'), w[0][0], 'arrow keys do nothing mid-test');
    await p.keyboard.type(w[1].slice(2) + ' ');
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
    await p.click('#b-b'); await p.click('#b-select');
    await p.shot('teal');
    await p.reload(); await p.waitForTimeout(1500);
    const on = await p.$$eval('#lcd [aria-pressed=true]', e => e.map(x => x.textContent));
    assert.deepEqual(on, ['timed', '60', 'punctuation', 'fiction'], 'settings survive a reload');
    await p.click('#b-b'); await p.shot('berry');
    await p.click('#b-b'); await p.shot('pocket');
    await p.click('#b-b'); await p.shot('atomic');
  },

  async 'phone'(b) {
    const p = await open(b, devices['iPhone 13']);
    await p.shot('phone');
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await p.tap('#b-a');
    await p.tap('#view');
    await p.keyboard.type((await p.words())[0] + ' ');
    await p.waitForTimeout(3000);
    await p.shot('phone-typing');
    await p.tap('#finish');
    await p.waitForTimeout(300);
    await p.shot('phone-results');
    assert.ok(await p.shown('#results'));
  }
};

(async () => {
  const browser = await chromium.launch();
  await Promise.all(Object.entries(checks).map(async ([name, run]) => {
    try { await run(browser); console.log('ok   ' + name); }
    catch (e) { console.log('FAIL ' + name + '\n' + e.message); process.exitCode = 1; }
  }));
  await browser.close();
})();
