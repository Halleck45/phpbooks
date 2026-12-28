# Says who?

A full deck of 52 cards for the things people say about PHP. The claim is on the front; the back has the verdict, a one-line answer, a chart and the sources. Each card has its own page, `/cards/<slug>/`, made to be sent as a link, and `/cards/print/` lays the deck out on A4 for double-sided printing.

Spades are about speed and the runtime, hearts about the people and the upkeep, diamonds about the language, clubs about who uses it and the ecosystem. Rank and suit are printed in the corners of both faces.

`cards.toml` holds the text. The charts read their numbers from `../skeptic/charts/data/`, the files behind the book's own charts, so a figure on a card is the figure in the book. The editorial rules are those of `skeptic/WRITING.md`.

```
make build          # the site into dist/ (python3, no dependency)
make serve          # the same, served at http://localhost:8000/cards/
make og             # link previews into images/og/ (Chrome), commit them
make pdf            # dist/says-who.pdf
make illustrations  # the card-back drawing (OPENAI_API_KEY), then make webp
```

`make dist` at the root copies `dist/` into `_site/cards/`.
