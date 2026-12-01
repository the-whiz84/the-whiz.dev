"""Build the English, Romanian and German resumes in public/files/.

The layout mirrors the LinkedIn PDF export, so the resumes stay in step with the
profile without keeping a separate LinkedIn profile per language.

    python3 -m venv .venv && .venv/bin/pip install -r scripts/resume/requirements.txt
    .venv/bin/python scripts/resume/build_resume.py

Needs macOS for Arial (Helvetica has no ș/ț glyphs in reportlab's base fonts).
"""

from __future__ import annotations

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import (
    BaseDocTemplate,
    CondPageBreak,
    Flowable,
    Frame,
    FrameBreak,
    KeepTogether,
    NextPageTemplate,
    PageTemplate,
    Paragraph,
    Spacer,
)

from content import LOCALES, Job, Resume

ROOT = Path(__file__).resolve().parents[2]
FONT_DIR = Path("/System/Library/Fonts/Supplemental")
pdfmetrics.registerFont(TTFont("Arial", FONT_DIR / "Arial.ttf"))

# Geometry and colours measured from the LinkedIn export (points, Letter page).
PAGE_W, PAGE_H = LETTER
SIDEBAR_W = 201.96
SIDEBAR_X = 21.6
MAIN_X = 223.6
MAIN_W = PAGE_W - MAIN_X - 20
SIDEBAR_BG = HexColor("#293D49")
INK = HexColor("#181818")
MUTED = HexColor("#B0B0B0")
SIDEBAR_INK = HexColor("#FFFFFF")
SIDEBAR_HEAD = HexColor("#E6E6E6")
SIDEBAR_MUTED = HexColor("#A3AEB6")


def style(name: str, size: float, leading: float, color=INK, **kw) -> ParagraphStyle:
    return ParagraphStyle(name, fontName="Arial", fontSize=size, leading=leading, textColor=color, **kw)


S = {
    "name": style("name", 26, 30),
    "headline": style("headline", 12, 15.5),
    "location": style("location", 12, 15.5, MUTED),
    "h2": style("h2", 15.8, 20, spaceBefore=4, spaceAfter=8),
    "summary": style("summary", 12, 18, spaceAfter=12),
    "company": style("company", 12, 16),
    "role": style("role", 11.5, 14.5),
    "dates": style("dates", 10.5, 14.7),
    "place": style("place", 10.5, 14.7, MUTED),
    "body": style("body", 10.5, 18),
    "edu_school": style("edu_school", 12, 16, spaceBefore=6),
    "side_h": style("side_h", 13, 16, SIDEBAR_HEAD, spaceBefore=16, spaceAfter=4),
    "side": style("side", 10.5, 17.5, SIDEBAR_INK),
    "side_cert": style("side_cert", 10.5, 20.3, SIDEBAR_INK),
}


class ShortRule(Flowable):
    """The short grey divider LinkedIn draws between sections."""

    def wrap(self, *_):
        return 36.7, 30

    def draw(self):
        self.canv.setStrokeColor(HexColor("#999999"))
        self.canv.setLineWidth(0.5)
        self.canv.line(0, 15, 36.7, 15)


def esc(text: str) -> str:
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def muted(text: str, color: str) -> str:
    return f'<font color="{color}">{esc(text)}</font>'


def sidebar(r: Resume) -> list[Flowable]:
    side_muted = SIDEBAR_MUTED.hexval().replace("0x", "#")
    out: list[Flowable] = [Paragraph(esc(r.labels.contact), S["side_h"])]
    out.append(Paragraph(f'<a href="mailto:{r.email}">{r.email}</a>', S["side"]))
    out.append(Spacer(0, 6))
    out.append(
        Paragraph(
            f'<a href="https://{r.linkedin}">{r.linkedin}</a><br/>{muted("(LinkedIn)", side_muted)}',
            S["side"],
        )
    )
    out.append(Paragraph(esc(r.labels.skills), S["side_h"]))
    out += [Paragraph(esc(s), S["side"]) for s in r.skills]
    out.append(Paragraph(esc(r.labels.languages), S["side_h"]))
    out += [Paragraph(f"{esc(lang)} {muted(f'({level})', side_muted)}", S["side"]) for lang, level in r.languages]
    out.append(Paragraph(esc(r.labels.certifications), S["side_h"]))
    out += [Paragraph(esc(c), S["side_cert"]) for c in r.certifications]
    out.append(Paragraph(esc(r.labels.publications), S["side_h"]))
    out += [Paragraph(esc(p), S["side_cert"]) for p in r.publications]
    return out


def job_block(job: Job, r: Resume, with_company: bool) -> list[Flowable]:
    head: list[Flowable] = []
    if with_company:
        head.append(Paragraph(esc(job.company), S["company"]))
    head.append(Paragraph(esc(job.title), S["role"]))
    head.append(Paragraph(esc(r.period(job.start, job.end)), S["dates"]))
    if job.place:
        head.append(Paragraph(esc(job.place), S["place"]))
    head.append(Spacer(0, 6))
    body = [Paragraph(esc(line), S["body"]) for line in job.lines]
    # Keep the heading with at least the first line of its description.
    return [KeepTogether(head + body[:1]), *body[1:], Spacer(0, 16)]


def main_column(r: Resume) -> list[Flowable]:
    out: list[Flowable] = [
        Spacer(0, 2),
        Paragraph(esc(r.name), S["name"]),
        Paragraph(esc(r.headline), S["headline"]),
        Paragraph(esc(r.location), S["location"]),
        Spacer(0, 14),
        Paragraph(esc(r.labels.summary), S["h2"]),
    ]
    out += [Paragraph(esc(p), S["summary"]) for p in r.summary]
    out += [ShortRule(), Paragraph(esc(r.labels.experience), S["h2"])]

    for employer in r.employers:
        if len(employer.jobs) == 1:
            out += job_block(employer.jobs[0], r, with_company=True)
            continue
        first = job_block(employer.jobs[0], r, with_company=False)
        group_head = [
            Paragraph(esc(employer.name), S["company"]),
            Paragraph(esc(r.total(employer)), S["dates"]),
            Spacer(0, 6),
        ]
        out += [CondPageBreak(120), *group_head, *first]
        for job in employer.jobs[1:]:
            out += job_block(job, r, with_company=False)

    out += [ShortRule(), Paragraph(esc(r.labels.education), S["h2"])]
    for school, detail in r.education:
        out.append(KeepTogether([Paragraph(esc(school), S["edu_school"]), Paragraph(esc(detail), S["body"])]))
        out.append(Spacer(0, 6))
    return out


def numbered_canvas(footer: str):
    """Canvas that knows the page count, for "Page X of Y" in the footer."""

    class NumberedCanvas(Canvas):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, **kwargs)
            self._pages: list[dict] = []

        def showPage(self):
            self._pages.append(dict(self.__dict__))
            self._startPage()

        def save(self):
            total = len(self._pages)
            for state in self._pages:
                self.__dict__.update(state)
                self.setFont("Arial", 9)
                self.setFillColor(INK)
                text = footer.format(page=self._pageNumber, total=total)
                self.drawCentredString(MAIN_X + MAIN_W / 2, 13.9, text)
                super().showPage()
            super().save()

    return NumberedCanvas


def paint_sidebar(canvas: Canvas, _doc) -> None:
    canvas.saveState()
    canvas.setFillColor(SIDEBAR_BG)
    canvas.rect(0, 0, SIDEBAR_W, PAGE_H, stroke=0, fill=1)
    canvas.restoreState()


def build(r: Resume) -> Path:
    out = ROOT / "public" / "files" / r.filename
    doc = BaseDocTemplate(
        str(out),
        pagesize=LETTER,
        title=r.pdf_title,
        author=r.name,
        subject=r.headline,
        lang=r.lang,
        leftMargin=0,
        rightMargin=0,
        topMargin=0,
        bottomMargin=0,
    )
    top, bottom = PAGE_H - 36, 36
    side = Frame(SIDEBAR_X, bottom, SIDEBAR_W - SIDEBAR_X - 12, top - bottom + 20, id="side", **_no_pad())
    main_first = Frame(MAIN_X, bottom, MAIN_W, top - bottom, id="main1", **_no_pad())
    main_rest = Frame(MAIN_X, bottom, MAIN_W, PAGE_H - 46 - bottom, id="main", **_no_pad())
    doc.addPageTemplates(
        [
            PageTemplate("first", [side, main_first], onPage=paint_sidebar),
            PageTemplate("rest", [main_rest], onPage=paint_sidebar),
        ]
    )
    story = [NextPageTemplate("rest"), *sidebar(r), FrameBreak(), *main_column(r)]
    doc.build(story, canvasmaker=numbered_canvas(r.labels.footer))
    return out


def _no_pad() -> dict:
    return {"leftPadding": 0, "rightPadding": 0, "topPadding": 0, "bottomPadding": 0, "showBoundary": 0}


if __name__ == "__main__":
    for resume in LOCALES:
        print(build(resume).relative_to(ROOT))
