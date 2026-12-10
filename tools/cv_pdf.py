"""Build the CV PDF — assets/press/gideok-moon-cv.pdf.

    python3 tools/cv_pdf.py

The discography and the performance list are read from assets/js/data.js, so the
CV says what the site says and a new concert appears here the next time this
runs. Education, ensembles and curation are written below. Performances dated
today or later are left out: a CV lists what has happened, and the page already
shows what is coming. Needs reportlab and node.
"""
import json, re, subprocess, datetime
from pathlib import Path
from reportlab.pdfgen import canvas as _canvas  # noqa: F401  (registers fonts' dependencies)
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import Color
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, Flowable, KeepTogether
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import stringWidth

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/press/gideok-moon-cv.pdf"
W, H = A4
L = R = 52
INK, GREY, RULE, ACC = Color(.067, .067, .067), Color(.435, .435, .435), Color(.863, .863, .863), Color(.31, .54, .37)

# Helvetica has no Hangul; IBM Plex Sans KR (OFL, tools/fonts) takes those runs.
for _w in ("Regular", "Bold"):
    pdfmetrics.registerFont(TTFont(f"PlexKR-{_w}", str(ROOT / f"tools/fonts/IBMPlexSansKR-{_w}.ttf")))

site = json.loads(subprocess.check_output(
    ["node", "-e", 'global.window={};eval(require("fs").readFileSync(process.argv[1],"utf8"));'
     'process.stdout.write(JSON.stringify(window.SITE))', str(ROOT / "assets/js/data.js")]))
A = site["artist"]
TODAY = datetime.date.today()

HANGUL = re.compile(r"([\uac00-\ud7a3\u3131-\u318e]+)")

# Characters outside Helvetica's Latin-1 set and outside Hangul (the č in Kolotoč)
# come from Arial where it is installed, and are reduced to plain letters where
# it is not, so the script still runs on a machine without it.
_ARIAL = {}
for _n, _f in (("Regular", "Arial.ttf"), ("Bold", "Arial Bold.ttf")):
    _p = Path("/System/Library/Fonts/Supplemental") / _f
    if _p.exists():
        pdfmetrics.registerFont(TTFont(f"ArialFB-{_n}", str(_p))); _ARIAL[_n] = True


def _fallback(ch, bold):
    try:
        ch.encode("cp1252"); return esc(ch)
    except UnicodeEncodeError:
        if _ARIAL:
            return f'<font name="ArialFB-{"Bold" if bold else "Regular"}">{esc(ch)}</font>'
        import unicodedata
        return unicodedata.normalize("NFKD", ch).encode("ascii", "ignore").decode() or "?"


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def rich(text, bold=False):
    """Escape, then put Hangul runs in the Korean face (Latin stays Helvetica)."""
    face = "PlexKR-Bold" if bold else "PlexKR-Regular"
    out = []
    for part in HANGUL.split(text):
        if not part:
            continue
        if re.search(r"[가-힣]", part):
            out.append(f'<font name="{face}">{esc(part)}</font>')
        else:
            out.append("".join(_fallback(ch, bold) for ch in part))
    return "".join(out)


def style(size=8.6, lead=12, color=INK, font="Helvetica", **kw):
    return ParagraphStyle("s", fontName=font, fontSize=size, leading=lead, textColor=color, **kw)


BODY, SMALL, GREYS = style(), style(8.2, 11.2), style(8.2, 11.2, GREY)


class Label(Flowable):
    """Small tracked caps over a hairline."""
    def __init__(self, text):
        super().__init__(); self.text = text; self.height = 30
    def wrap(self, aw, ah):
        self.width = aw; return aw, self.height
    def draw(self):
        c = self.canv
        c.setFont("Helvetica-Bold", 7); c.setFillColor(GREY)
        t = c.beginText(0, 16); t.setCharSpace(1.3); t.textOut(self.text); t.setCharSpace(0); c.drawText(t)
        c.setStrokeColor(RULE); c.setLineWidth(.6); c.line(0, 8, self.width, 8)


def rows(data, widths, pad=2.2):
    t = Table(data, colWidths=widths, splitByRow=1)
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), pad), ("BOTTOMPADDING", (0, 0), (-1, -1), pad),
    ]))
    return t


def P(text, st=BODY, bold=False):
    return Paragraph(rich(text, bold), st)


def build():
    story = []
    FULL = W - L - R
    COL = [86, FULL - 86]

    # ---- masthead
    story += [Paragraph('<font name="Helvetica-Bold" size="30">Gideok Moon</font>', style(30, 34)), Spacer(1, 4),
              Paragraph("Drummer, improviser and composer from Korea, based in Bern.", style(10, 14, GREY)), Spacer(1, 5),
              Paragraph(f'{A["email"]} &nbsp;·&nbsp; gideokmoon.com &nbsp;·&nbsp; instagram.com/gideok_moon', style(8.6, 12, GREY)),
              Spacer(1, 22)]   # room for the portrait and its credit beside the masthead

    # ---- profile: the Short bio from data.js, word for word, so the CV and
    # the site never describe him differently. Its first sentence repeats the
    # masthead, so it starts at the second.
    short = next(b["text"] for b in site["bios"] if b["id"] == "short")
    short = short.split(". ", 1)[1] if short.startswith("Gideok Moon is ") else short
    story += [Label("PROFILE"), Paragraph(rich(short), style(9.2, 13.4)), Spacer(1, 2)]

    # ---- education
    story += [Label("EDUCATION"), rows([
        [P("2025 – 2027", GREYS), P("Master of Music Performance (Jazz and Contemporary Music), Bern University of the Arts (HKB). "
                                    "Main teacher Jim Black. Composition minor.")],
        [P("2024", GREYS), P("Improvisation workshops with cellist Okkyung Lee, Seoul.")],
        [P("2022", GREYS), P("Bachelor of Music (Postmodern Music), Kyung Hee University, Seoul.")],
    ], COL)]

    # ---- ensembles
    ens = [
        ("i!i!o", "Trio with Tobias Rüetschi (no-input mixing board) and Jessie Chen (voice). Bern."),
        ("EDGE", "Quartet with Lukas Mohl, Nil Flückiger and Mattia Facchini. Bern."),
        ("Life and Sound", "Duo with saxophonist Sangbeom Kim."),
        ("ieum", "Solo project exploring electroacoustic improvisation."),
        ("MoIM", "Improvisation collective formed in Seoul in 2023. Founding member."),
    ]
    story += [Label("PROJECTS"), rows([[Paragraph(rich(n, True), style(8.6, 12, INK, "Helvetica-Bold")), P(d)] for n, d in ens], COL)]
    story += [Spacer(1, 4), rows([[P("2026", GREYS), P("Organising team, HKB Pop-up Festival 2026.")]], COL)]

    # ---- discography
    def rel_row(r):
        by = "" if r["credited"] == "Gideok Moon" else r["credited"]
        bits = [by, r.get("label", ""), r.get("note", "")]
        meta = ", ".join(b for b in bits if b)
        txt = f'<i>{rich(r["title"])}</i>' + (f' &nbsp;<font color="#6f6f6f">{esc(meta)}</font>' if meta else "")
        return [P(str(r["year"]), GREYS), Paragraph(txt, BODY)]
    leader = sorted([r for r in site["releases"] if r["role"] == "leader"], key=lambda r: -r["year"])
    side = sorted([r for r in site["releases"] if r["role"] != "leader"], key=lambda r: -r["year"])
    story += [Label("DISCOGRAPHY"),
              rows([[P("As leader", GREYS), ""]] + [rel_row(r) for r in leader] +
                   [[P("As sideman", GREYS), ""]] + [rel_row(r) for r in side], COL)]

    # ---- performances
    done = [d for d in site["live"]["dates"] if d["date"] < TODAY.isoformat()]
    done.sort(key=lambda d: d["date"], reverse=True)
    data, last_year = [], None
    for d in done:
        y = d["date"][:4]
        label = re.sub(r",?\s*\d{4}$", "", d["label"]).strip()
        label = "" if re.fullmatch(r"\d{4}", d["label"].strip()) else label
        text = f'<b>{rich(d["project"], True)}</b>, {rich(d["venue"])}'
        data.append([P(y if y != last_year else "", GREYS), P(label, GREYS), Paragraph(text, BODY)])
        last_year = y
    t = rows(data, [40, 62, FULL - 102], pad=1.9)
    # a little air above each new year
    st = []
    prev = None
    for i, d in enumerate(done):
        if d["date"][:4] != prev and i:
            st.append(("TOPPADDING", (0, i), (-1, i), 9))
        prev = d["date"][:4]
    t.setStyle(TableStyle(st))
    story += [Label("SELECTED PERFORMANCES"), t]

    # ---- press
    story += [Spacer(1, 10), Label("PRESS")]
    for q in site["press"]:
        story += [Paragraph(f'<i>“{esc(q["quote"])}”</i> &nbsp;<font color="#6f6f6f">{esc(q["source"])}'
                            f'{(", " + esc(q["detail"])) if q.get("detail") else ""}</font>', style(8.6, 12.4)), Spacer(1, 4)]

    def page(c, doc):
        c.saveState()
        if doc.page == 1:
            # Portrait at the top right of the masthead, credited under it.
            pw, ph = 64, 80
            x, y = W - R - pw, H - 46 - ph
            c.drawImage(str(ROOT / "assets/img/press/cv-portrait.jpg"), x, y, pw, ph)
            credit = next((p.get("credit") for p in site["photos"] if p["file"].endswith("gideok-moon-01.jpg")), "")
            if credit:
                c.setFont("Helvetica", 5.8); c.setFillColor(GREY)
                c.drawRightString(W - R, y - 8, f"Photo: {credit}")
        c.setStrokeColor(RULE); c.setLineWidth(.6); c.line(L, 44, W - R, 44)
        c.setFont("Helvetica", 7.2); c.setFillColor(GREY)
        t = c.beginText(L, 32); t.setCharSpace(.4)
        t.textOut(f"Gideok Moon  ·  CV  ·  gideokmoon.com  ·  updated {TODAY.strftime('%B %Y')}"); t.setCharSpace(0); c.drawText(t)
        c.drawRightString(W - R, 32, f"{doc.page}")
        c.restoreState()

    doc = BaseDocTemplate(str(OUT), pagesize=A4, leftMargin=L, rightMargin=R, topMargin=46, bottomMargin=60,
                          title="Gideok Moon — CV", author="Gideok Moon")
    doc.addPageTemplates([PageTemplate(id="p", frames=[Frame(L, 60, W - L - R, H - 46 - 60, id="f", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=page)])
    doc.build(story)
    print(OUT.relative_to(ROOT), f"{doc.page} pages, {len(done)} performances")


if __name__ == "__main__":
    build()
