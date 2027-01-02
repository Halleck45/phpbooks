# Local development for "PHP in 2026, the Facts" (the skeptical evaluator book).
#
#   make en             serve the English book and open it in the browser
#   make fr             serve the French version (fr/) the same way
#   make zh-CN          serve the Simplified Chinese version
#   make build          build all three languages
#   make pdf            build the English book and print it to book.pdf
#   make pdf-fr         same for the French version, into book-fr.pdf
#   make epub           build the English book and convert it to book.epub (needs pandoc)
#   make epub-fr        same for the French version, into book-fr.epub
#   make charts         regenerate the SVG charts from charts/data (needs python3)
#   make illustrations  generate missing illustrations (needs OPENAI_API_KEY)
#   make lint           syntax-check every PHP code block with the local php binary
#   make clean          remove build output

MDBOOK ?= mdbook
FR_ENV = MDBOOK_BOOK__SRC=fr MDBOOK_BOOK__LANGUAGE=fr MDBOOK_BOOK__TITLE="🐘 PHP en 2026, factuellement - 0.1.0" MDBOOK_BUILD__BUILD_DIR=book-fr
ZH_ENV = MDBOOK_BOOK__SRC=zh-CN MDBOOK_BOOK__LANGUAGE=zh-CN MDBOOK_BOOK__TITLE="🐘 2026 年的 PHP：用事实说话 - 0.1.0" MDBOOK_BOOK__DESCRIPTION="2026 年，PHP 的现状如何？本书从数据出发，介绍 PHP 的性能、决策机制和使用成本，也讨论哪些场合不适合用 PHP。每个数字都注明来源和日期。" MDBOOK_BUILD__BUILD_DIR=book-zh-CN

CHROME ?= $(shell command -v google-chrome || command -v google-chrome-stable || command -v chromium || command -v chromium-browser)
CHROME_FLAGS = --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000

.PHONY: en fr zh-CN build build-en build-fr build-zh-CN pdf pdf-fr pdf-zh-CN epub epub-fr epub-zh-CN charts illustrations lint clean

en:
	$(MDBOOK) serve --open

fr:
	$(FR_ENV) $(MDBOOK) serve --open

zh-CN:
	$(ZH_ENV) $(MDBOOK) serve --open

build: build-en build-fr build-zh-CN

build-en:
	$(MDBOOK) build

build-fr:
	$(FR_ENV) $(MDBOOK) build

build-zh-CN:
	$(ZH_ENV) $(MDBOOK) build

pdf: build-en
	$(CHROME) $(CHROME_FLAGS) --print-to-pdf="$(CURDIR)/book.pdf" "file://$(CURDIR)/book/print.html"

pdf-fr: build-fr
	$(CHROME) $(CHROME_FLAGS) --print-to-pdf="$(CURDIR)/book-fr.pdf" "file://$(CURDIR)/book-fr/print.html"

pdf-zh-CN: build-zh-CN
	$(CHROME) $(CHROME_FLAGS) --print-to-pdf="$(CURDIR)/book-zh-CN.pdf" "file://$(CURDIR)/book-zh-CN/print.html"

epub: build-en
	../scripts/build-epub.py . src book book.epub

epub-fr: build-fr
	../scripts/build-epub.py . fr book-fr book-fr.epub

epub-zh-CN: build-zh-CN
	../scripts/build-epub.py . zh-CN book-zh-CN book-zh-CN.epub

charts:
	python3 charts/build.py

illustrations:
	../scripts/generate-illustrations.sh

lint:
	../scripts/lint-code-blocks.sh src fr zh-CN

clean:
	rm -rf book book-fr book-zh-CN
