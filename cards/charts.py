"""The picture on the back of a card, as HTML sized in cqi like the rest of it.

Numbers come from skeptic/charts/data/<name>.json, the files the book's own
charts are drawn from, so a figure on a card is the figure in the book.
"""

import html
import json
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "skeptic" / "charts" / "data"
e = html.escape


class ChartError(Exception):
    pass


def _data(name):
    path = DATA / f"{name}.json"
    if not path.exists():
        raise ChartError(f"no data file skeptic/charts/data/{name}.json")
    return json.loads(path.read_text())


def _en(label):
    return label["en"] if isinstance(label, dict) else label


def _pick(rows, wanted):
    """Rows by key, or by English label when the file has no keys."""
    index = {}
    for r in rows:
        index[str(r.get("key", _en(r["label"])))] = r
        index[_en(r["label"])] = r
    out = []
    for w in wanted:
        if w not in index:
            raise ChartError(f"no row {w!r}")
        out.append((w, index[w]))
    return out


def _fmt(value, suffix):
    if suffix == "k" and value >= 1000:
        return f"{value / 1000:.1f}M"
    if suffix in ("%", " s") or isinstance(value, float):
        text = f"{value:.1f}".rstrip("0").rstrip(".") if isinstance(value, float) else str(value)
        return text + suffix
    return f"{value:,}" + suffix


def _caption(spec):
    return f'<p class="cap">{e(spec["caption"])}</p>' if spec.get("caption") else ""


def bars(spec):
    suffix = spec.get("suffix", "")
    if "values" in spec:
        rows = [(v["label"], v["label"], v["value"], v.get("hi", False)) for v in spec["values"]]
    else:
        labels, hi = spec.get("labels", {}), set(spec.get("hi", []))
        rows = []
        for want in spec["rows"]:
            name, _, key = want.rpartition(":")
            [(k, r)] = _pick(_data(name or spec["data"])["rows"], [key])
            rows.append((k, labels.get(k, _en(r["label"])), r["value"], k in hi))
    top = max(r[2] for r in rows)
    out = "".join(
        f'<div class="bar{" hi" if hi else ""}"><span class="l">{e(label)}</span>'
        f'<span class="t"><span class="b" style="--w:{max(value / top * 100, 0.8):.1f}%"></span></span>'
        f'<span class="n">{e(_fmt(value, suffix))}</span></div>'
        for _, label, value, hi in rows
    )
    return f'<div class="chart bars">{out}</div>' + _caption(spec)


def line(spec):
    panels = []
    for ln in spec["lines"]:
        d = _data(ln["data"])
        series = next(s for s in d["series"] if s["key"] == ln["series"])
        xs, ys = d["x"], series["values"]
        top = max(ys) * 1.08
        w, h = 100, 34
        pts = [(i / (len(ys) - 1) * w, h - y / top * h) for i, y in enumerate(ys)]
        poly = " ".join(f"{x:.2f},{y:.2f}" for x, y in pts)
        area = f"0,{h} {poly} {w},{h}"
        unit = ln.get("unit", "")
        fmt = (lambda v: f"{v:g}%") if unit == "%" else (lambda v: f"{v:g} {unit}")
        panels.append(
            f'<div class="spark"><p class="sl">{e(ln["label"])}</p>'
            f'<svg viewBox="0 0 {w} {h}" preserveAspectRatio="none" aria-hidden="true">'
            f'<polygon points="{area}" class="area"/><polyline points="{poly}" class="stroke"/></svg>'
            f'<p class="ends"><span>{xs[0]}<b>{fmt(ys[0])}</b></span><span>{xs[-1]}<b>{fmt(ys[-1])}</b></span></p></div>'
        )
    return f'<div class="chart lines n{len(panels)}">{"".join(panels)}</div>' + _caption(spec)


def stack(spec):
    d = _data(spec["data"])
    row = next(r for r in d["rows"] if _en(r["label"]) == spec["row"])
    hi = set(d.get("highlight", []))
    parts = "".join(
        f'<span class="seg{" hi" if p["key"] in hi else " old"}" style="--w:{p["value"]}%">'
        f'<b>{e(p["label"])}</b>{p["value"]:.0f}%</span>'
        for p in row["parts"]
    )
    return f'<div class="chart stack"><div class="segs">{parts}</div></div>' + _caption(spec)


def _months(ym):
    y, m = ym.split("-")
    return int(y) * 12 + int(m) - 1


def support(spec):
    d = _data(spec["data"])
    rows = _pick(d["rows"], spec["rows"])
    lo = min(_months(r["start"]) for _, r in rows)
    hi = max(_months(r["end"]) for _, r in rows) + 1
    span = hi - lo
    pos = lambda ym: (_months(ym) - lo) / span * 100
    lines = "".join(
        f'<div class="lane"><span class="l">{e(_en(r["label"]).replace("PHP ", "").replace(" (planned)", "*"))}</span><span class="t">'
        f'<span class="act" style="left:{pos(r["start"]):.1f}%;width:{pos(r["active"]) - pos(r["start"]):.1f}%"></span>'
        f'<span class="sec" style="left:{pos(r["active"]):.1f}%;width:{pos(r["end"]) - pos(r["active"]):.1f}%"></span>'
        f'</span></div>'
        for _, r in rows
    )
    years = range(lo // 12 + 1, hi // 12 + 1, 2)
    ticks = "".join(f'<span style="left:{(y * 12 - lo) / span * 100:.1f}%">{y}</span>' for y in years)
    today = f'<span class="today" style="left:{pos(d["today"]):.1f}%"></span>'
    return (f'<div class="chart support"><div class="lanes">{lines}<div class="track"><div class="axis">{ticks}</div>{today}</div></div>'
            f'<p class="legend"><i class="act"></i>active <i class="sec"></i>security only <span>* planned</span></p></div>') + _caption(spec)


def milestones(spec):
    steps = "".join(f'<li><b>{e(s["year"])}</b><span>{e(s["text"])}</span></li>' for s in spec["steps"])
    return f'<ol class="chart steps">{steps}</ol>' + _caption(spec)


def code(spec):
    lines = []
    for ln in spec["code"].strip("\n").split("\n"):
        cls = ' class="c"' if ln.lstrip().startswith(("//", "/**", "{#")) else ""
        lines.append(f"<span{cls}>{e(ln)}</span>")
    return f'<pre class="chart code"><code>{"".join(lines)}</code></pre>' + _caption(spec)


def figure(spec):
    return f'<div class="chart figure"><p class="big">{e(spec["number"])}</p><p class="what">{e(spec["label"])}</p></div>'


def vote(spec):
    yes, no = spec["yes"], spec["no"]
    share = yes / (yes + no) * 100
    return (
        f'<div class="chart vote"><div class="tally"><span class="yes" style="--w:{share:.1f}%">{yes} yes</span>'
        f'<span class="no">{no} no</span><span class="bar23"><i>two thirds</i></span></div></div>'
    ) + _caption(spec)


def workers(spec):
    # A drawing, not data: four workers, requests as blocks, one of them slow.
    lanes = [
        [(0, 14), (18, 12), (34, 16), (54, 10), (68, 14), (86, 12)],
        [(4, 86)],
        [(2, 18), (24, 10), (38, 14), (56, 16), (76, 18)],
        [(0, 10), (14, 20), (38, 12), (54, 14), (72, 10), (86, 12)],
    ]
    out = "".join(
        '<div class="lane"><span class="l">w' + str(i + 1) + '</span><span class="t">'
        + "".join(f'<span class="req{" slow" if w > 50 else ""}" style="left:{x}%;width:{w}%"></span>' for x, w in reqs)
        + "</span></div>"
        for i, reqs in enumerate(lanes)
    )
    return f'<div class="chart workers">{out}</div>' + _caption(spec)


def columns(spec):
    if "pairs" in spec:
        rows = "".join(f'<li><span>{e(a)}</span><b>{e(b)}</b></li>' for a, b in spec["pairs"])
        return f'<ul class="chart pairs">{rows}</ul>' + _caption(spec)
    col = lambda title, names, cls: (
        f'<div class="{cls}"><p>{e(title)}</p><ul>{"".join(f"<li>{e(n)}</li>" for n in names)}</ul></div>')
    return (f'<div class="chart columns">{col(spec["left_title"], spec["left"], "left")}'
            f'{col(spec["right_title"], spec["right"], "right")}</div>') + _caption(spec)


KINDS = {
    "bars": bars, "line": line, "stack": stack, "support": support, "milestones": milestones,
    "code": code, "figure": figure, "vote": vote, "workers": workers, "columns": columns,
}


def render(spec):
    if spec.get("kind") not in KINDS:
        raise ChartError(f"unknown chart kind {spec.get('kind')!r}")
    return f'<figure class="viz viz-{spec["kind"]}">{KINDS[spec["kind"]](spec)}</figure>'
