# Illustrations for the deck

Two drawings: the pattern printed on the claim side of every card, the side you see when the deck is dealt face down, and the small emblem next to the name of the deck in the header. Same format as the `illustrations.md` of the books, read by `scripts/generate-illustrations.sh`. Generate them with `make illustrations` from this folder, then `make webp`; the files land in `images/`.

The card does not show its drawing as it is. `cards.css` inverts it and screens it over the indigo at low opacity, so the black lines become faint cream lines on the card. That only works with black ink on a pure white background, with no colour and no grey fill. Until the file exists, the cards show the plain indigo. The emblem sits on the cream page with its white multiplied away, and is inverted in dark mode; until it exists, the header shows the name alone.

## Common style

> Black ink line art on a pure white background, drawn with a technical pen, even line weight, crisp and clean. Black and white only: no color, no grey, no shading, no gradients, no textures, no filled areas. Generous white space. Absolutely no text, no letters, no numbers, no logos anywhere in the image. No watermark, no signature.

---

## card-back.png

- Where: the claim side of every card, under the claim, in faint lines.
- Idea: a proper card back, the kind a deck of cards has, built from the motifs of the deck: the small round elephant of the books, curly braces, lightning bolts, little boxes, quotation marks.
- Priority: must have.
- Format: portrait.

**Prompt.** The back design of a playing card, in the style of a classic deck: engraved and ornamental, but light and airy, fine lines. It fills a tall portrait frame. A thin double-line border runs all around, inset from the edges, with small rounded corners. Inside it, a symmetrical ornamental pattern that looks the same when the card is turned upside down (two-fold rotational symmetry). At the exact centre, a small oval medallion framed by a delicate ring holds a small, round, friendly elephant seen from the side, drawn in simple outline. Around the medallion, a fine lattice of interlacing curves spreads to the border, and woven into it, very small and repeated in a regular rhythm, are pairs of curly braces, tiny lightning bolts, small cubes drawn in outline and pairs of quotation-mark shapes. The pattern is dense enough to read as a texture from a distance and light enough that most of the surface stays white. The upper and lower halves mirror each other exactly.

## logo.png

- Where: the header of every page, 44 pixels high, left of the words "Says who?".
- Idea: the deck's character doubting, the way the reader's colleague does, with a card in hand.
- Priority: must have.
- Format: square.

**Prompt.** A small emblem, centered, filling most of the square with a narrow even margin. A small, round, friendly elephant seen from the front, shoulders up, one eyebrow raised in a skeptical, amused look. With its trunk it holds up a single playing card, slightly tilted, whose face shows nothing but one large open quotation mark shape. Bold, simple shapes with thick, even lines, few details, so that it stays readable when shrunk to the size of an icon. The elephant and the card are outlines with white inside.
