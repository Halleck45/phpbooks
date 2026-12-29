# Says who? The deck of cards about PHP claims, built from cards.toml.
#
#   make build    write the site into dist/ (python3, no dependency)
#   make serve    build, then serve dist/ at http://localhost:8000/cards/
#                 (the chapter links need the books: use make site at the root)
#   make og       render the 1200x630 link previews into images/og/, one per
#                 card and one for the deck (needs Chrome and network access
#                 for the fonts); commit them
#   make pdf      print the deck to dist/says-who.pdf, A4, double-sided
#   make illustrations   generate the card-back drawing of illustrations.md
#                 into images/ (needs OPENAI_API_KEY); ARGS="--force" to redo it
#   make webp     convert images/*.png to the light WebP the cards load first
#                 (needs cwebp); run it after illustrations

PORT ?= 8000
CHROME ?= $(shell command -v google-chrome || command -v google-chrome-stable || command -v chromium || command -v chromium-browser)
CHROME_FLAGS ?= --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000
SERVE_DIR = /tmp/says-who-$(USER)

.PHONY: build serve og pdf illustrations webp clean

build:
	python3 build.py

serve: build
	rm -rf $(SERVE_DIR) && mkdir -p $(SERVE_DIR) && ln -s $(CURDIR)/dist $(SERVE_DIR)/cards
	@echo "http://localhost:$(PORT)/cards/"
	python3 -m http.server $(PORT) --directory $(SERVE_DIR)

og:
	python3 build.py --og
	mkdir -p images/og
	@for f in og/*.html; do \
	  name=$$(basename $$f .html); \
	  $(CHROME) --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
	    --window-size=1200,630 --virtual-time-budget=10000 \
	    --screenshot="$(CURDIR)/images/og/$$name.png" "file://$(CURDIR)/$$f" 2>/dev/null; \
	done
	rm -rf og
	python3 build.py

# The print page links its fonts from Google, so Chrome needs the network.
pdf: build
	$(CHROME) $(CHROME_FLAGS) --print-to-pdf="$(CURDIR)/dist/says-who.pdf" "file://$(CURDIR)/dist/print/index.html"

illustrations:
	ILLUSTRATIONS_SPEC="$(CURDIR)/illustrations.md" ILLUSTRATIONS_OUT="$(CURDIR)/images" ../scripts/generate-illustrations.sh $(ARGS)

ART = $(wildcard images/*.png)

webp: $(ART:.png=.webp)
	@if [ -z "$(ART)" ]; then echo "no drawing in images/ yet: run make illustrations first (needs OPENAI_API_KEY)"; exit 1; fi

images/%.webp: images/%.png
	cwebp -quiet -q 80 -m 6 -resize 800 0 $< -o $@

clean:
	rm -rf dist og
