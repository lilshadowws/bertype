# bertype

A typing test inside a dark atomic purple handheld. No build step and no dependencies: open `index.html`, or play it at <https://lilshadowws.github.io/bertype/>.

## What it does

- **Timed**: 15, 30, 60 or 120 seconds. The clock starts on your first key. Afterwards you get wpm, raw, accuracy, consistency, letter counts, a speed graph and your high score.
- **Zen**: endless random words with no clock. Press Enter when you are done.
- **Categories**: gaming, tech, fiction, everyday and cars, about 650 to 1400 words each, picked from the bar at the bottom of the screen.
- **Genres**: gaming (fps, rpg, survival, strategy, retro), tech (coding, web, data, hardware, security, media) and fiction (fantasy, mystery, horror, romance, sci-fi, history). All start switched on; toggle any of them and the words follow.
- **Code**: with punctuation on, tech types like code: made-up lines of JavaScript, Python, CSS, HTML, SQL and more; with numbers on, the lines get numbers too.
- **No quick repeats**: words are dealt from a shuffled deck, so a word never returns within 60 words.
- **Phones**: detected automatically. Tap the words to type; while the on-screen keyboard is open only the timer and words show, and closing it brings the menus back.
- **Focus**: while you type, every menu and button fades out and is switched off.

| Key | Does |
| --- | --- |
| Esc, or Tab then Enter | restart with new words |
| Enter | finish zen, or start the next test from the results |
| Left / Right | change category (before you start typing) |
| Up / Down | change time (before you start typing) |
| Backspace | also steps back into the previous word if it has a mistake |

The console's own buttons work too: the d-pad does the same as the arrow keys, A switches timed and zen, B changes the screen palette, and the two small buttons toggle sound and deal new words.

## Where the design comes from

**[Monkeytype](https://monkeytype.com)**: three visible lines with the active one in the middle, a gliding caret, letters that colour as you go, extra letters added to the word, red underlines on wrong words, and the scoring rules (wpm counts only correctly typed words; fixing a typo does not restore accuracy). Scoring notes: [raw vs wpm](https://gameslikemonkeytype.com/wpm).

**Game Boy Color (1998)**: the see-through [Atomic Purple](https://en.wikipedia.org/wiki/Game_Boy_Color) shell with the board showing, the five-colour wordmark, the red power light, switchable screen palettes like the [boot-time button combos](https://tcrf.net/Notes:Game_Boy_Color_Bootstrap_ROM), and the two power-on notes, calculated from the [boot ROM's register values](https://docs.rs/crate/neser/1.2.0/source/src/gb/boot_rom.rs).

## Code

| File | Holds |
| --- | --- |
| `js/words.js` | word lists; add a category by adding an entry (`code` patterns are optional) |
| `js/engine.js` | typing rules and scoring, no DOM |
| `js/app.js` | screen, keyboard, settings |
| `js/chart.js`, `js/sound.js`, `js/shell.js` | results graph, sounds, circuit board drawing |

`npm test` runs the scoring tests. `npm run e2e` runs the browser checks and needs Playwright.

`.github/workflows/pages.yml` publishes the site on every push to `main` (and to `claude/project-thread-ee6rai`, currently the default branch).

Fonts: VT323 and Press Start 2P, both under the SIL Open Font License (`fonts/LICENSE.txt`). Not affiliated with Nintendo or Monkeytype.
