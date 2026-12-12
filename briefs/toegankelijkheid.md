# Brief: WCAG 2.1 AA in the lesson components

Casper's requirement (12 December 2026): every slide and every `/visualisaties/` page meets WCAG 2.1 level AA. The main failure is contrast: components dim things with `opacity` (0.2 to 0.4) or use light colours, so text drops to 1.3:1 where 4.5:1 is needed.

Read first: `AGENTS.md` (this project) and the component you change. Change only styling and accessibility attributes; never what a component shows or teaches, and keep its look as close as you can.

## The rules

- **Text contrast (1.4.3):** 4.5:1 for normal text, 3:1 for large text (24px, or 18.66px bold, as rendered). This includes text that is "dimmed" to show it is done, skipped or not chosen: dimmed text must still pass.
- **Non-text contrast (1.4.11):** borders, icons and shapes that carry meaning (the edge of a button, a state marker, a line in a chart that you must see) need 3:1 against what is next to them.
- **No opacity for dimming text.** Show "done / skipped / out" with a passing muted colour plus a second cue (strikethrough, dashed border, a label, an icon), never with low opacity. `opacity: 0` to hide something, and fades during a transition, are fine.
- **Colour is not the only cue (1.4.1):** when a colour means right/wrong or on/off, add a shape, word or pattern too.
- **Names (4.1.2, 1.1.1):** an `<svg role="img">` needs `aria-label` (or a `<title>`); a decorative SVG gets `aria-hidden="true"`; every `input`, `select` and `textarea` has a `<label>` or `aria-label`; a button with only an icon has `aria-label`.

## Colours that pass (contrast ratios)

Since 12 December 2026 decks and visualisations use the site's palette (`addon/styles/merk.css`). The theme variables keep their old names: `--c-forest` and `--c-ink` are indigo, `--c-moss` is muted indigo, `--c-sage` is lavender.

| text \ background | cream #FBF7EC | code #F3EDDD | lavender (sage) #D6D3E8 | white | sunflower #F2B705 | indigo #1F1D52 |
| --- | --- | --- | --- | --- | --- | --- |
| indigo (forest, ink) #1F1D52 | 14.5 | 13.3 | 10.6 | 15.5 | 8.5 | 1.0 |
| muted indigo (moss) #4A4880 | 7.8 | 7.1 | 5.7 | 8.3 | 4.6 | **1.9** |
| muted #5F5D84 | 5.8 | 5.3 | **4.2** | 6.2 | **3.4** | **2.5** |
| red #A4262C | 6.8 | 6.2 | 5.0 | 7.3 | **4.0** | **2.1** |
| cream #FBF7EC | 1.0 | **1.1** | **1.4** | **1.1** | **1.7** | 14.5 |
| sunflower #F2B705 | **1.7** | **1.6** | **1.2** | **1.8** | 1.0 | 8.5 |

Bold numbers fail for normal text. So: moss and red are fine on every light background except sunflower; muted `#5F5D84` only on cream, code and white. On sunflower use indigo. Sunflower is a background or a marker, never text on a light background. For muted ("done") text use `#5F5D84`. Other background colours a component uses: compute the ratio (the formula is in `scripts/contrast.js`).

## How to check

- `node scripts/kiek.mjs <code>` now reports every text contrast failure per slide and click, and `node scripts/vis-test.mjs <codes> --stil` per visualisation page (first and last step). Both must report no `contrast` lines for your lessons.
- The checker reads what is painted behind the text, including SVG shapes. If you are sure a report is wrong (for example text over a photo), say so in your report with the reason; don't change the checker.
- Look at the screenshots of the slides you changed: the component must still read as before, with the dimmed parts clearly dimmed.
- `python3 scripts/check_lessen.py` stays clean. Do not commit, build the site or deploy. Touch only the components of your lessons (not `addon/`, `scripts/` or the theme).

## Report back

Per component: what you changed and how "dimmed" or highlighted states are now shown. Anything you could not fix, and any checker report you believe is wrong.
