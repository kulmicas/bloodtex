# Ideas

Better or further than the spec. None of these is built.

**One text run for math and prose.** A placeholder picture starts and ends on a cell, so a formula has up to one cell of
slack, split over its sides. If bx ever drew a whole paragraph row as one picture, the slack would go. It would cost the
terminal's own font for the words, so I would not do it for editing, only for a reading view.

**Pictures per glyph instead of per formula.** Every formula is one picture today, 5 KB on average. Over a slow SSH link
a sheet of glyphs sent once would be less, but kitty placeholders give a cell one picture, so glyphs that overlap cells
would need stacking. Not worth it until someone feels the 5 KB.

**Slots are already there.** `Tree.slots()` gives every place still to be filled in, in source order. That is all `Tab`
to the next slot needs. The same tree gives matrix cells, so grid editing is a matter of rewriting source ranges.

**Diff the tree to keep the picture still.** While typing, the formula jumps when a bracket closes. Holding the old
width until the edit settles would look calmer.

**Row operations as arithmetic.** The label over the arrow, `R_2 \to R_2 - 3R_1`, is enough to compute the next matrix.
With `pkg/rational` bx could fill it in, or say which entry is wrong.

**PDF from the same marks.** `Formula.marks` are glyphs and rules in em, with no pixels. A PDF needs those, the
font file and a page. The `pdf` package in Blood should be looked at first.

**Ask terminals for the baseline.** No terminal reports where its text baseline is, so the library assumes 79% down the
cell. It is right for Rex with its font. A setting is the honest fix; a terminal query would be the real one.

**Say which command is not LaTeX.** `\R` and `\norm` are drawn, with a note that other tools will not know them. bx could offer to
write the `\newcommand` at the top of the page.

**Numbers for equations.** GitHub and Obsidian do not count them, KaTeX does. `\tag` works. Counting needs the whole page, like macros.
