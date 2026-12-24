# Math in the terminal, from the ground up in Blood

A spec for the agent that builds this. It says what is needed and why. How to do it is yours to work out.
`bloodtex` is only a working name.

## The goal

Mico wants the best place to do math homework: a modal terminal editor where you write math in a Markdown
document, fast, and see it beautifully typeset right where you wrote it. It should be simple and fun.

The editor is Bleedhix (`bx`), written in Blood, in `~/vibe/bleedhex`. This project is separate. It builds the part
that turns LaTeX into pixels in a terminal and proves that it looks and feels great. If it does, bx takes it in as a
dependency. So build it as a library with a small demo program, and keep bx in mind throughout.

The homework is proofs, linear algebra, discrete math and basic math. The terminals are Ghostty and Rex, on macOS.
bx also runs on Linux.

## What is fixed

- **Blood all the way down.** No wrapper around TeX, KaTeX, MathJax, Typst, FreeType, CoreText or any other renderer,
  no helper process, and no new C. Reading the font, laying out the math, filling the shapes and talking to the terminal are all Blood.
  Blood's own packages are allowed. Use, change or replace them, whichever gives the best result.
- **Fast and lean.** It will run in an editor with one thread, between key presses. Measure time, memory and binary
  size from the start, and report them.
- **It cannot crash or hang the editor.** Half-typed and nonsense LaTeX is the normal case while someone types.
  Bad input or a bad font gives an error value or a partial result, never a trap, and work is bounded.
- **It costs nothing when unused.** A file without math must not load a font or do any of this work.
- **The document stays plain text.** Standard LaTeX in Markdown, `$...$` and `$$...$$`, readable by other tools.

## What the editor needs from it

**Render.** From LaTeX source, inline or display style, a text size, a colour and the terminal's cell size in pixels: an image with
transparency, the number of cells it covers, and where its baseline is. The result must be the same every time for the
same input, so it can be cached.

**Sit in a sentence.** Proofs are mostly prose, so inline math matters most. `Let $x \in A \cap B$` must sit on the same
baseline as the terminal's own text, at a matching size and weight, and leave the row height alone. The editor must be
able to tell when a formula is too tall for one row, so it can show it some other way.

**Live in a scrolling, split screen.** Formulas scroll, get cut off at pane edges, move when text above them changes,
disappear when edited and come back. They must leave no ghosts, not flicker, and not be sent again when only their
place changed. They must survive a resize, a font size change and a theme change.

**Keep up with typing.** A live preview redraws on every key. While the source is incomplete, show the most useful
thing possible instead of flashing an error.

**Map between source and picture.** The editor will want to know which source made which part of the picture, and
which part is the numerator, the matrix cell or the left side of an equation. This makes it possible to select by math
structure, click in a formula, and highlight the part being edited. Do not design it out, even if it comes later.

**Point at mistakes.** An error should say where in the source it is, and what is wrong, in words a student understands.

**Degrade well.** If the terminal has no image support or there is no usable math font, the caller must find out cheaply
and be able to show the source.

## The math it must cover

- **Logic and proofs:** quantifiers, connectives, implications, turnstiles, therefore and because, end-of-proof marks,
  negated relations.
- **Sets and functions:** membership, subsets, operations, number sets, power sets and other calligraphic letters,
  set-builder notation, maps.
- **Discrete math:** sums and products with limits, binomials, congruences and `\pmod`, divides and does not divide,
  floor and ceiling, recurrences, `cases`.
- **Linear algebra:** matrices with every common bracket, determinants, augmented matrices, dots in matrices, vectors, norms,
  inner products, transposes, named operators such as rank and span, row operations written over arrows.
- **Everyday math:** fractions, roots, powers, indices, Greek, the usual functions, limits, integrals, text inside math.
- **Multi-line work:** aligned derivations, numbered or labelled steps, boxed answers.

Go by what a student writes, not by a list of commands. Collect real homework in these subjects as the test set.

## What the editor will do later

None of this belongs here now, but the design should make it easy:

- Show a formula in place, and its source when the cursor enters it.
- Expand short triggers while typing in math, with `Tab` to the next slot: fractions, roots, Greek, logic and sets.
- Edit a matrix as a grid: move between cells, add and remove rows and columns.
- Start the next step of a derivation or a row reduction from the current one.
- Insert proof skeletons: induction, contradiction, both directions, cases.
- Export a page to hand in. The same shapes and layout should be able to go to a PDF at any size, so do not tie
  everything to pixels.
- Perhaps check a step, such as a row operation or a truth table.

If you see a better idea than any of these, write it down in `IDEAS.md`. Those are welcome.

## What is known so far

Checked on 2026-12-24 by reading source and binaries. Nothing has been drawn on a screen yet, so trust nothing here
that you can test.

- Blood 0.0.19 is at `~/.blood/bin/blood`, not on PATH. Load the `blood` skill first. `blood guide packages` lists its packages.
- The package `math.tex` parses LaTeX math and lays it out by TeX's rules, in 100% Blood. It reads a font's
  metrics but not the shapes of its glyphs. It ships no font.
- In a copy of its source these looked missing: `\binom`, `\pmod`, `\nmid`, `\substack`, `\mathcal`, `\operatorname`,
  `\therefore`, `\because`, `\qed`, `\not`, `vmatrix`, `array`, `align`, `\boxed`, `\underbrace`, `\overset`,
  `\tag`. The search was for quoted names, so check in the installed version.
- The `svg` package can fill shapes on the CPU. I found no reader of glyph outlines and no PDF writer in Blood.
- macOS has STIX Two Math at `/System/Library/Fonts/Supplemental/STIXTwoMath.otf`. Linux often has no math font. Any font we
  ship must have a licence that allows it, and its size counts.
- Rex's binary contains Ghostty's terminal library and names for the kitty graphics protocol, including the Unicode placeholders
  that tie an image to text cells. That looks like the natural fit for scrolling and split panes. How well it works in
  either terminal is untested.
- Rex keeps terminals alive on a server and shows them in an app. Find out what that means for images, for instance on
  reattaching, and for sending them by file or shared memory.
- bx draws text cells through Blood's `terminal` package. An image has to live beside that without fighting it.

## First, find out if this is worth it

The biggest unknown is whether it looks good at a normal terminal font size. Answer that before building
broadly. Take the shortest honest path to a real sentence with inline math and one matrix, on screen in both Ghostty
and Rex, on light and dark backgrounds, while scrolling. Real pixels from real glyphs, no stand-ins.

Look at it yourself, take screenshots and show them to Mico. If it does not look good, say so plainly and say what would fix it.

## Done, for the proof of concept

- A demo opens a Markdown page of real homework from the subjects above, with the math typeset in the text, and scrolls it
  smoothly in both terminals.
- A second demo shows a formula being typed, redrawn on every key.
- The math above is covered, or the gaps are listed.
- Random and broken input, and broken fonts, have been thrown at it at length without a trap or a hang.
- Pictures are compared with a trusted renderer's. Such a renderer may be used as a reference in tests, never in the
  product.
- Time per formula from source to pixels, both first time and cached, with memory and the binary size it adds, are
  measured. The hope is well under a millisecond for a typical formula once the font is loaded. That is a guess, not a measurement.
- It builds and passes its tests on macOS and builds for Linux.
- A short note says how bx should call it, what bx itself must change, and what turned out differently from this spec.

## Working here

- Order, structure, algorithms, names and interfaces are yours. If something in this spec is wrong or in the way, say so and do the
  better thing, except for "What is fixed".
- Read bx to learn what it needs, but do not change anything in `~/vibe/bleedhex`. It has uncommitted work.
  Its `DESIGN.md` and `HANDOFF.md` are the place to start.
- When Blood gets in the way, make the smallest example that shows it and write it down.
- Measure before and after. Report misses as plainly as hits.
- Install nothing, publish nothing and push nothing without asking Mico.
