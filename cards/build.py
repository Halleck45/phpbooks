#!/usr/bin/env python3
"""Build the "Says who?" deck from cards.toml.

    python3 build.py            write the site into dist/
    python3 build.py --og       also write og/<slug>.html, the 1200x630 pages
                                that `make og` screenshots into images/og/

The site is static: dist/index.html deals every card, dist/<slug>/ is the page
of one card (the link people share), dist/print/ lays the deck out on A4 sheets,
fronts then backs, for double-sided printing.
"""

import html
import json
import shutil
import sys
import tomllib
from pathlib import Path

import charts

HERE = Path(__file__).resolve().parent
DIST = HERE / "dist"
OG = HERE / "og"
BASE_URL = "https://php-books.net/cards/"
BOOK = "skeptic/"  # relative to the site root, one level above the deck
MAX_WORDS = 48     # beyond this the back of a printed card overflows
PER_SHEET = 6      # 3 x 2 cards of 66 x 110 mm on A4
COLS = 3

SUITS = {
    "speed": ("Speed", '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    "language": ("Language", '<path d="M8 3C6 3 5 4 5 6v3c0 1.5-1 2.5-2 3 1 .5 2 1.5 2 3v3c0 2 1 3 3 3M16 3c2 0 3 1 3 3v3c0 1.5 1 2.5 2 3-1 .5-2 1.5-2 3v3c0 2-1 3-3 3"/>'),
    "ecosystem": ("Ecosystem", '<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>'),
    "people": ("People", '<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1M16 3.1a4 4 0 0 1 0 7.8M22 21v-1a7 7 0 0 0-4-6.3"/>'),
}

VERDICTS = {
    "false": "False",
    "outdated": "Outdated",
    "half": "Half true",
    "true": "True",
}


FONTS = (
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
    '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600'
    '&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">'
)

ICON = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E"
    "%3Crect x='14' y='4' width='72' height='92' rx='10' fill='%23fffdf8' stroke='%234f5b93' stroke-width='7'/%3E"
    "%3Ctext x='50' y='67' font-size='46' text-anchor='middle' font-family='Georgia' fill='%234f5b93'%3E%3F%3C/text%3E%3C/svg%3E"
)

GITHUB = (
    '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>'
)

e = html.escape


def art(name):
    """images/<name>.webp when `make webp` made it, else the .png, else None."""
    for ext in ("webp", "png"):
        if (HERE / "images" / f"{name}.{ext}").exists():
            return f"images/{name}.{ext}"
    return None


def stylesheet():
    css = (HERE / "cards.css").read_text()
    for slot, name in (("__CARD_BACK__", "card-back"), ("__MASCOT__", "logo")):
        found = art(name)
        css = css.replace(f'url("{slot}")', f'url("{found}")' if found else "none")
    return css


def load():
    cards = tomllib.loads((HERE / "cards.toml").read_text())["card"]
    errors, seen = [], set()
    chapters = {p.stem for p in (HERE.parent / "skeptic" / "src").glob("ch*.md")}
    for c in cards:
        name = c.get("slug", "?")
        for key in ("slug", "suit", "verdict", "claim", "retort", "answer", "read", "sources"):
            if not c.get(key):
                errors.append(f"{name}: missing {key}")
        if name in seen:
            errors.append(f"{name}: duplicate slug")
        seen.add(name)
        if c.get("suit") not in SUITS:
            errors.append(f"{name}: unknown suit {c.get('suit')}")
        if c.get("verdict") not in VERDICTS:
            errors.append(f"{name}: unknown verdict {c.get('verdict')}")
        if c.get("read") not in chapters:
            errors.append(f"{name}: no chapter skeptic/src/{c.get('read')}.md")
        words = len(c.get("answer", "").split())
        if words > MAX_WORDS:
            errors.append(f"{name}: answer is {words} words, {MAX_WORDS} at most")
        try:
            c["chart_html"] = charts.render(c.get("chart", {}))
        except (charts.ChartError, KeyError, StopIteration) as err:
            errors.append(f"{name}: chart: {err!r}")
        for field in ("claim", "retort", "answer"):
            if "\u2014" in c.get(field, "") or "\u2013" in c.get(field, ""):
                errors.append(f"{name}: dash in {field}")
    if errors:
        sys.exit("cards.toml:\n  " + "\n  ".join(errors))
    return cards


def suit_svg(suit, cls="suit"):
    return (f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{SUITS[suit][1]}</svg>')


def front(c, turn=""):
    return (
        f'<div class="face front">{turn}'
        f'{suit_svg(c["suit"], "suit tl")}{suit_svg(c["suit"], "suit br")}'
        f'<p class="claim">{e(c["claim"])}</p>'
        f'<span class="mascot" aria-hidden="true"></span>'
        f'<p class="mark">Says who?</p>'
        f'</div>'
    )


def back(c, root, mode, turn="", attrs=""):
    """mode: "web" for the site, "print" for the paper card."""
    sources = ", ".join(
        f'<a href="{e(s["url"])}" rel="noopener">{e(s["title"])}</a>' if mode == "web" else e(s["title"])
        for s in c["sources"]
    )
    if mode == "web":
        foot = (
            f'<p class="foot"><a href="{root}../{BOOK}{c["read"]}.html">Read the chapter</a>'
            f'<a href="{root}{c["slug"]}/" class="share">Card link</a></p>'
        )
    else:
        foot = f'<p class="foot url">php-books.net/cards/{c["slug"]}</p>'
    return (
        f'<div class="face back"{attrs}>{turn}'
        f'<div class="head"><p class="stamp">{e(c.get("stamp", VERDICTS[c["verdict"]]))}</p>{suit_svg(c["suit"], "suit")}</div>'
        f'<p class="retort">{e(c["retort"])}</p>'
        f'{c["chart_html"]}'
        f'<p class="answer">{e(c["answer"]).replace("PHP-FPM", "PHP\u2011FPM")}</p>'
        f'<p class="sources">{sources}</p>'
        f'{foot}'
        f'</div>'
    )


def card(c, root, tag="li"):
    """A card that turns over: one button per face, the hidden face is inert."""
    claim = e(c["claim"])
    return (
        f'<{tag} class="card v-{c["verdict"]}" id="{c["slug"]}" data-slug="{c["slug"]}">'
        f'<div class="card-inner">'
        f'{front(c, f"<button class=turn type=button aria-label=\"Turn over: {claim}\"></button>")}'
        f'{back(c, root, "web", "<button class=turn type=button aria-label=\"Turn back to the claim\"></button>", " inert")}'
        f'</div>'
        f'</{tag}>'
    )


def page(title, body, root, *, description, url, image, extra_head="", body_class=""):
    logo = art("logo")
    logo = f'<img src="{root}{logo}" alt="" width="44" height="44">' if logo else ""
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(description)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(description)}">
<meta property="og:image" content="{image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{ICON}">
{FONTS}
<link rel="stylesheet" href="{root}cards.css">
{extra_head}</head>
<body class="{body_class}">
<header class="top wrap">
    <a class="name" href="{root}">{logo}<span>Says who?</span></a>
    <nav aria-label="Site">
        <a href="{root}../">The books</a>
        <a href="{root}print/">Print it</a>
        <a class="github" href="https://github.com/Halleck45/phpbooks" aria-label="The deck on GitHub" title="The deck on GitHub">{GITHUB}</a>
    </nav>
</header>
{body}
<footer class="wrap">
    <p class="umbrella"><a href="https://thephp.foundation/"><img src="{root}images/php-foundation.svg" alt="" width="40" height="40">Written under the umbrella of The PHP Foundation</a></p>
    <p>The numbers come from <a href="{root}../{BOOK}">PHP in 2026, the Facts</a>, with their sources. If a card is wrong, <a href="https://github.com/Halleck45/phpbooks/issues">tell me</a>.</p>
</footer>
<script src="{root}cards.js" defer></script>
</body>
</html>
"""


def index(cards):
    fan = "".join(
        f'<a class="fan-card card v-{c["verdict"]}" href="{c["slug"]}/" tabindex="-1" aria-hidden="true">{front(c)}</a>'
        for c in cards[2::-1]
    )
    deck = "\n".join(card(c, "") for c in cards)
    body = f"""<main>
<section class="hero wrap">
    <div class="pitch">
        <h1>Someone just said it again.</h1>
        <p>The next time someone at work tells you PHP is slow, look for the card and send them the link. The back has the answer and the numbers behind it, and each number links to where it came from.</p>
    </div>
    <div class="fan">{fan}</div>
</section>
<section class="deck wrap" aria-label="The cards">
    <div class="finder">
        <label for="q" class="sr-only">What did they say?</label>
        <input id="q" type="search" placeholder="What did they say? Try &ldquo;slow&rdquo;" autocomplete="off" spellcheck="false">
        <span class="count" aria-live="polite"></span>
    </div>
    <ul class="cards">
{deck}
    </ul>
    <p class="empty" hidden>No card for that one yet. <a href="https://github.com/Halleck45/phpbooks/issues">Suggest it on GitHub</a>, with a source.</p>
</section>
<dialog class="viewer" aria-label="Card">
    <button type="button" class="close" aria-label="Close" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <button type="button" class="step prev" aria-label="Previous card" data-go="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
    <div class="stage"><div class="slot"></div>
        <div class="actions">
            <button type="button" class="action primary" data-share>Share</button>
            <a class="action" data-page href="">Card page</a>
        </div>
    </div>
    <button type="button" class="step next" aria-label="Next card" data-go="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
</dialog>
</main>"""
    return page(
        "Says who? Things people say about PHP",
        body, "",
        description="Someone said PHP is slow. Here is the card to send them: the claim on the front, the evidence on the back, a source for every figure.",
        url=BASE_URL,
        image=BASE_URL + "images/og/index.png",
        body_class="home",
    )


def single(cards, i):
    c = cards[i]
    prev_c, next_c = cards[i - 1], cards[(i + 1) % len(cards)]
    body = f"""<main class="single wrap">
    <a class="step prev" href="../{prev_c["slug"]}/" rel="prev" aria-label="Previous card: {e(prev_c["claim"])}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></a>
    <div class="stage">
        {card(c, "../", "div")}
        <div class="actions">
            <button type="button" class="action primary" data-share>Share</button>
            <a class="action" href="../" data-deal>Deal another</a>
        </div>
    </div>
    <a class="step next" href="../{next_c["slug"]}/" rel="next" aria-label="Next card: {e(next_c["claim"])}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></a>
</main>
<script>window.DECK = {json.dumps([x["slug"] for x in cards])};</script>"""
    return page(
        f'\u201c{c["claim"]}\u201d Says who?',
        body, "../",
        description=f'{c.get("stamp", VERDICTS[c["verdict"]])}. {c["retort"]}',
        url=f'{BASE_URL}{c["slug"]}/',
        image=f'{BASE_URL}images/og/{c["slug"]}.png',
        body_class="one",
    )


def printable(cards):
    sheets = []
    for start in range(0, len(cards), PER_SHEET):
        chunk = cards[start:start + PER_SHEET]
        chunk += [None] * (PER_SHEET - len(chunk))
        fronts = "".join(
            f'<div class="card v-{c["verdict"]}"><div class="card-inner">{front(c)}</div></div>' if c else '<div class="card blank"></div>'
            for c in chunk
        )
        # Long-edge duplex: each row of backs is mirrored so it lands behind its front.
        rows = PER_SHEET // COLS
        mirrored = [chunk[r * COLS + (COLS - 1 - col)] for r in range(rows) for col in range(COLS)]
        backs = "".join(
            f'<div class="card v-{c["verdict"]}"><div class="card-inner">{back(c, "../", "print")}</div></div>' if c else '<div class="card blank"></div>'
            for c in mirrored
        )
        sheets.append(f'<section class="sheet">{fronts}</section>\n<section class="sheet backs">{backs}</section>')
    n = len(sheets)
    body = f"""<main class="print-intro wrap">
    <h1>Print the deck</h1>
    <p>{len(cards)} cards on {n * 2} A4 pages, the claims on one page and their answers on the next. Print double-sided, flipping on the long edge, at actual size (100 percent, no fit to page). Cut along the light lines: each card is 66 by 110 millimetres.</p>
    <p><button type="button" class="action primary" onclick="window.print()">Print</button> <a class="action" href="says-who.pdf">Download the PDF</a></p>
</main>
<div class="sheets">
{chr(10).join(sheets)}
</div>"""
    return page(
        "Print the deck. Says who?",
        body, "../",
        description="The whole deck on A4, double-sided, ready to cut.",
        url=BASE_URL + "print/",
        image=BASE_URL + "images/og/index.png",
        body_class="print",
    )


def og_page(c):
    """1200 x 630, screenshotted by `make og`. Same CSS as the site."""
    if c is None:
        fan = "".join(f'<div class="card v-{x["verdict"]}">{front(x)}</div>' for x in load()[2::-1])
        inner = f'<div class="og-text"><p class="og-title">Says who?</p><p class="og-sub">php-books.net/cards</p></div><div class="fan og-fan">{fan}</div>'
    else:
        inner = (
            f'<div class="card v-{c["verdict"]} og-card"><div class="card-inner">{front(c)}</div></div>'
            f'<div class="og-text v-{c["verdict"]}"><p class="stamp">{e(c.get("stamp", VERDICTS[c["verdict"]]))}</p>'
            f'<p class="og-retort">{e(c["retort"])}</p><p class="og-url">php-books.net/cards</p></div>'
        )
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8">{FONTS}
<link rel="stylesheet" href="cards.css"></head><body class="og"><div class="og-frame">{inner}</div></body></html>"""


def main():
    cards = load()
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    (DIST / "cards.css").write_text(stylesheet())
    shutil.copy(HERE / "cards.js", DIST / "cards.js")
    if (HERE / "images").exists():
        shutil.copytree(HERE / "images", DIST / "images")
    (DIST / "index.html").write_text(index(cards))
    for i, c in enumerate(cards):
        (DIST / c["slug"]).mkdir()
        (DIST / c["slug"] / "index.html").write_text(single(cards, i))
    (DIST / "print").mkdir()
    (DIST / "print" / "index.html").write_text(printable(cards))
    if "--og" in sys.argv:
        OG.mkdir(exist_ok=True)
        (OG / "cards.css").write_text(stylesheet())
        if (HERE / "images").exists():
            shutil.copytree(HERE / "images", OG / "images", dirs_exist_ok=True)
        (OG / "index.html").write_text(og_page(None))
        for c in cards:
            (OG / f'{c["slug"]}.html').write_text(og_page(c))
    print(f"{len(cards)} cards into {DIST.relative_to(HERE.parent)}/")


if __name__ == "__main__":
    main()
