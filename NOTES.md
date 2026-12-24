# bloodtex

Notes for whoever puts this in bx, and the numbers behind the [README](README.md).

## How bx calls it

```
// Once, when a file first has math on screen. No math, no font.
let f = tex.Font.open(bytes)?          // fails: show the source
f.set_weight(0.02)                     // a little bolder, to match a terminal font
let shelf = tex.Shelf.new(1)           // the pictures the terminal has

// Laying out a line: where is math, and how many cells does it take?
tex.find_math(text, at)                // -> at, end, from, to, display
let ask = tex.Ask { display, em: cell.em(), cell, text: 0xBFBDB6, faint: 0x565B66 }
let p = shelf.measure(mut f, source, ask)   // cols, above, below. Paints nothing.

// Drawing a frame: for each formula in sight
let p = shelf.show(mut f, source, ask, mut wire)
terminal.put_grapheme(mut g, x + c, y + r, tex.cell_text(r, c), terminal.style_fg(terminal.hex_color(p.id)))
shelf.sweep(mut wire)                  // after the last one
h.write(wire)                          // before the frame, then clear it
```

- `above == 0 && below == 0` means it fits in the row. Inline math shrinks to 80% at most to manage that. If it
  still does not fit, bx decides: more rows, the source, or `shelf.break_before` to go on in the next row.
- Cells outside the pane are just not written. The terminal cuts the picture. Nothing is sent when a formula moves.
- A new theme, size or cell makes a new `ask`, so a new picture. Old ones go when there is more than 64 MB of them.
- `ask.cols` breaks display math that is wider, before a relation or an operator, and then shrinks it to 80% at most.
- After an edit, `shelf.set_macros(tex.Macros.read_page(text), mut wire)`. It does nothing if no `\newcommand` changed.
- `shelf.study` gives the formula as it is drawn. `formula.under` finds the node under a pixel, `formula.region` where a node is.
- `tex.typeset` gives the formula itself. `tree.notes` has the mistakes, with where and what; `unfinished` marks those
  that more typing may cure, so show them quietly. `tree.at_source` finds the node at a byte.
  `tree.slots()` lists the places still empty. `marks` are glyphs and lines in em, so a PDF can use them.

`demo/stage.blood` and `demo/page.blood` do all of this.

## What bx must change

Read at bx commit cccc61d. Nothing there was touched.

1. **Ask the terminal.** Send `tex.send_question`; `Gi=31;OK` comes back as an `.Unknown` event from
   `Screen.read_event`. See `read_page` in `demo/main.blood`. Cells also need truecolor, since the colour is the picture's number.
2. **Cells that stand for a stretch of source.** `Wrap` in `src/layout.blood` knows hints, which are cells with no source.
   Math is the opposite: from byte `from` to `to` is `cols` cells. `wrap_line`, `width_between`, `Wrap.cell_of` and the loop
   in `src/draw.blood` have to agree on it, and motions across it too. This is the largest piece.
3. **Rows taller than one.** `Row` is one screen row everywhere, `Spot.step` included. Inline math does not need this. `$$` math does:
   it could be `above + 1 + below` rows of the line, like wrapped ones.
4. **Write before the frame.** In `run`, `h.write(wire)` goes between `e.draw` and `h.show`, and `shelf.clear` on leaving and
   suspending.
5. **Pixels.** `Host.size` has `ws_xpixel` and `ws_ypixel`. If they are 0, show the source.

Start with inline math that fits its row, outside the line with the cursor: 1, 2, 4 and 5.

## Measured

Apple M-series Mac, release build, 14x32 cells, the 74 formulas in `pages/corpus.txt`.

| | median | 90% | worst |
|---|---|---|---|
| First time a formula is seen, source to bytes for the terminal | 101 us | 144 us | 218 us |
| Again with the glyphs known, such as at the next key | 62 us | 81 us | 126 us |
| Already on the shelf | 0.08 us | | |

Of the 62 us, 3 are typesetting, 21 painting and 38 packing. On a busy machine all of it was up to twice as slow. On a 12-core
x86 Linux laptop with Noto Sans Math the medians are 159 and 129 us. Opening the font takes 10 to 50 us once it is in memory.
A formula is about 22,000 pixels and 5 KB to send.

- Binary: 414 KB more than the same small program without it (548,625 against 135,092 bytes). It was 364 KB before macros, line
  breaking and the other 200 symbols. In bx it may be less, since part of that is `std` code bx may already have. Not measured in bx.
- Memory: 1.4 MB more, of which the font file is 0.8. The bench with all 74 formulas peaks at 6.2 MB.
- The slowest of 300,000 random formulas took 129 ms, typeset twice and painted. A picture is at most 8 million pixels (32 MB).
  bx should `measure` first and not `show` what is far larger than the screen.

## Tested

- 27 tests, on macOS and on Linux. One sends a picture and its cells through Blood's own terminal emulator and checks that every
  cell shows its part. One reads all of the roughly 230 formulas of the six homework pages, and none may get a complaint.
- Fuzzing: in the last round 300,000 random and broken formulas and 60,000 broken fonts. 120,000 of the formulas came
  after the last change to macros. No trap and no hang since the fixes. It found an endless descent on nested `\text`, notes past the end of the source, slow spelling advice, and
  macros that copied for 0.2 s. `demo fuzz text|fonts pages/corpus.txt SEED COUNT [FONT]` repeats it.
- Against KaTeX: every display formula of the five newer pages side by side, by eye. Of the commands KaTeX knows, what is missing is under *Not covered*.
- Against Chrome's MathML in the same font: `tools/compare.js`. Median width is 3.3% off, 90% within 13%, worst 36%. What remains looks like Chrome not
  following TeX: wider columns, no margins round fractions, other room round sums. Real TeX was not at hand to settle it.
- Rex, before macros and line breaking: dark, light, scrolling, split panes, a live resize, typing.
- Ghostty 1.4.0 on macOS: dark, light, scrolling, split panes, typing, 13 to 50 points, broken lines. Seen in stills, not as moving pictures.
- Linux: tests, bench, and what the demo sends to its terminal, which has the same pixels as on the Mac. **Nobody has looked at it on a
  Linux screen yet.**
- **Not tested:** a live resize in Ghostty. Reattaching in Rex. tmux, which needs pictures passed through and gets no help with that.
- **The homework is mine,** written to look like homework. It is not a real student's.

## Not covered

`CD` diagrams, counting equations by itself (`\tag` works), `\verb`, `\def` with delimited arguments, `\above`, HTML commands,
KaTeX's own colour commands, CFF2 fonts, formulas over 297 cells wide (cut off). `\hdashline` is a whole line. `\rule` leaves its room
empty. `\colorbox` colours the frame, not the ground. The demo's Markdown is headings, lists, code and paragraphs.

## What turned out differently from the spec

- **Not built on `math.tex`.** It lacks much of what the spec lists and cannot draw. One tree that knows its source, from parser to
  pixels, was less work than two.
- **No font shipped,** so no licence and no size. A Linux machine without a math font shows the source.
- **Placeholders work in Rex and Ghostty,** and fit better than hoped: a formula is text cells to the grid, so scrolling, splits and
  clipping came free and `terminal` needed no change.
- **The baseline is a guess.** No terminal tells where it is, so it is 79% down the cell. It is right in Rex and Ghostty with this font. bx should
  have a setting: `Cell.base`.
- **Dollars follow Pandoc, but code wins.** In "$10, and not `x$`" Pandoc finds math. Here it is a price and some code.
- **Up to a cell of slack.** A picture ends on a cell, so there can be a slightly wide space beside inline math.
