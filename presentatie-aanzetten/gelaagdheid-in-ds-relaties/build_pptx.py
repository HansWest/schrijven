#!/usr/bin/env python3
"""
Genereert een kant-en-klare 16:9 PowerPoint (.pptx) vanuit
slide-deck-gelaagdheid-in-ds-relaties.md, inclusief opmaak, tabellen
en sprekersnotities.

Gebruik:
    /tmp/pptx-venv/bin/python3 build_pptx.py
"""

from pathlib import Path
import re
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

DIR = Path(__file__).resolve().parent
MD_PATH = DIR / "slide-deck-gelaagdheid-in-ds-relaties.md"
OUT_PATH = DIR / "gelaagdheid-in-ds-relaties.pptx"

# Kleurenpalet (warm donker thema - Kink-Aware Coach)
BG_DARK = RGBColor(0x16, 0x16, 0x1D)
CARD_BG = RGBColor(0x21, 0x22, 0x2E)
CARD_ALT = RGBColor(0x29, 0x2B, 0x3A)
BORDER_SUBTLE = RGBColor(0x38, 0x3A, 0x4E)
TEXT_MAIN = RGBColor(0xF3, 0xF0, 0xEA)
TEXT_MUTED = RGBColor(0xB8, 0xB3, 0xA8)
ACCENT_GOLD = RGBColor(0xE0, 0xA4, 0x58)
ACCENT_SAGE = RGBColor(0x6B, 0xA3, 0x92)
ACCENT_ROSE = RGBColor(0xC9, 0x6A, 0x5B)
HEADER_BG = RGBColor(0x2D, 0x2F, 0x42)

FONT_NAME = "Helvetica Neue"


def parse_markdown_slides(md_text: str):
    """Parseert delen en slides uit het markdown-draaiboek."""
    slides = []
    current_part = ""
    current_slide = None
    in_notes = False

    lines = md_text.splitlines()
    for raw in lines:
        line = raw.rstrip()

        # Deel-header (# Deel 1: ...)
        m_part = re.match(r"^#\s+(Deel\s+\d+:.*)$", line)
        if m_part:
            current_part = m_part.group(1).strip()
            in_notes = False
            continue

        # Slide-header (## Slide N: ...)
        m_slide = re.match(r"^##\s+Slide\s+(\d+):\s*(.*)$", line)
        if m_slide:
            if current_slide:
                slides.append(current_slide)
            current_slide = {
                "num": int(m_slide.group(1)),
                "label": m_slide.group(2).strip(),
                "part": current_part,
                "title": "",
                "subtitle": "",
                "speaker": "",
                "body_lines": [],
                "notes_lines": [],
            }
            in_notes = False
            continue

        if not current_slide:
            continue

        if line.strip() == "---":
            # Houd horizontale lijn binnen body als subtiele scheiding, tenzij aan het eind
            if not in_notes and current_slide["body_lines"]:
                current_slide["body_lines"].append("---SPLIT---")
            continue

        if line.startswith("> **Sprekersnotities:**") or line.startswith("> **Sprekersnotities:**"):
            in_notes = True
            rest = line.split("**Sprekersnotities:**", 1)[1].strip()
            if rest:
                current_slide["notes_lines"].append(rest)
            continue

        if in_notes:
            if line.startswith(">"):
                note_txt = line[1:].strip()
                if note_txt:
                    current_slide["notes_lines"].append(note_txt)
            elif line.strip() == "":
                continue
            else:
                in_notes = False

        if not in_notes:
            # Metadata-velden voor de slidekop
            if line.startswith("**Titel:**"):
                current_slide["title"] = line.replace("**Titel:**", "", 1).strip()
            elif line.startswith("**Kop:**"):
                current_slide["title"] = line.replace("**Kop:**", "", 1).strip()
            elif line.startswith("**Ondertitel:**"):
                current_slide["subtitle"] = line.replace("**Ondertitel:**", "", 1).strip()
            elif line.startswith("**Spreker:**"):
                current_slide["speaker"] = line.replace("**Spreker:**", "", 1).strip()
            else:
                current_slide["body_lines"].append(line)

    if current_slide:
        slides.append(current_slide)

    # Opschonen van trailing splits en notities
    for s in slides:
        while s["body_lines"] and s["body_lines"][-1] in ("", "---SPLIT---"):
            s["body_lines"].pop()
        notes = "\n\n".join(s["notes_lines"])
        # Verwijder buitenste markdown-cursivering in sprekersnotities
        notes = re.sub(r'^\*"(.*)"\*$', r'\1', notes.strip(), flags=re.S)
        notes = notes.replace("*", "")
        s["notes"] = notes

    return slides


def extract_blocks(body_lines):
    """Zet slide-regels om in gestructureerde blokken (tabellen, lijsten, paragrafen, callouts)."""
    blocks = []
    i = 0
    skip_visual_desc = False
    n = len(body_lines)

    while i < n:
        line = body_lines[i].strip()
        if not line:
            skip_visual_desc = False
            i += 1
            continue

        if line == "---SPLIT---":
            blocks.append({"type": "divider"})
            skip_visual_desc = False
            i += 1
            continue

        # **Visueel:** zelf niet als platte tekst tonen; de beschrijvende regel erna overslaan
        # tenzij het direct een lijst/tabel/code-rij is die op de slide hoort
        if line.startswith("**Visueel:**"):
            skip_visual_desc = True
            i += 1
            continue

        if skip_visual_desc:
            # Beschrijvende meta-regels over het visuele ontwerp overslaan (niet de inhoud!)
            is_meta_desc = (
                not line.startswith("|")
                and not line.startswith("-")
                and not line.startswith("•")
                and not re.match(r"^\d+\.", line)
                and not line.startswith("`")
                and not line.startswith("*")
                and (
                    line.endswith(":")
                    or "achtergrond" in line.lower()
                    or "overzicht" in line.lower()
                    or "kolommen" in line.lower()
                    or "kaarten" in line.lower()
                    or "cirkels" in line.lower()
                    or "driehoek" in line.lower()
                    or "taart-illustratie" in line.lower()
                    or "blokken" in line.lower()
                    or "balans met" in line.lower()
                    or "rustige" in line.lower()
                    or "minimalistische" in line.lower()
                    or "korte weergave" in line.lower()
                    or "twee zinnen" in line.lower()
                    or "twee polen" in line.lower()
                    or "drie kernankers" in line.lower()
                    or "bovenin één" in line.lower()
                    or "daaronder twee" in line.lower()
                )
            )
            if is_meta_desc:
                i += 1
                continue
            skip_visual_desc = False

        if line.lower().startswith("daaronder twee duidelijke kolommen"):
            i += 1
            continue

        # Tabel
        if line.startswith("|"):
            rows = []
            while i < n and body_lines[i].strip().startswith("|"):
                row_str = body_lines[i].strip()
                cells = [c.strip() for c in row_str.strip("|").split("|")]
                # Sla separator-rij (--- / :---) over
                if not all(re.match(r"^:?-{2,}:?$", c) for c in cells if c):
                    rows.append(cells)
                i += 1
            if rows:
                blocks.append({"type": "table", "rows": rows})
            continue

        # Pill-rij met backticks (zoals op Slide 7: `Vastbinden` · `Bevelen` ...)
        if line.startswith("`") and "·" in line:
            pills = [p.strip().strip("`") for p in line.split("·")]
            blocks.append({"type": "pills", "items": pills})
            i += 1
            continue

        # Ongeordende of geordende lijst
        if line.startswith("- ") or re.match(r"^\d+\.\s+", line):
            items = []
            while i < n:
                cur = body_lines[i].strip()
                if cur.startswith("- "):
                    items.append(("bullet", cur[2:].strip()))
                    i += 1
                elif re.match(r"^\d+\.\s+", cur):
                    m = re.match(r"^(\d+\.)\s+(.*)$", cur)
                    items.append((m.group(1), m.group(2).strip()))
                    i += 1
                elif cur.startswith("  -") or (body_lines[i].startswith("  ") and cur.startswith("- ")):
                    items.append(("subbullet", cur.lstrip("- ").strip()))
                    i += 1
                else:
                    break
            blocks.append({"type": "list", "items": items})
            continue

        # Callout / Kernpunt / Nuance / Kernvraag / Kernzin / Kerninzicht
        m_call = re.match(
            r"^\*\*(Kernpunt|Nuance|Kernvraag|Kernzin|Kerninzicht):\*\*\s*(.*)$",
            line,
        )
        if m_call:
            label = m_call.group(1)
            text = m_call.group(2).strip()
            if not text and i + 1 < n and body_lines[i + 1].strip():
                i += 1
                text = body_lines[i].strip()
            blocks.append({"type": "callout", "label": label, "text": text})
            i += 1
            continue

        # Tussenkopje (bijv. **Spelregels voor deze 90 minuten:**)
        if re.match(r"^\*\*[^*]+\*\*:?$", line):
            blocks.append({"type": "subheading", "text": line.strip("*").strip()})
            i += 1
            continue

        # Gewone paragraaf / quote
        blocks.append({"type": "paragraph", "text": line})
        i += 1

    return blocks


def add_formatted_runs(p, text: str, font_size: int, base_color=TEXT_MAIN, bold_color=None):
    """Voegt runs toe met ondersteuning voor **bold**, *italic*, en `code`."""
    # Vervang markdown-links [tekst](url) door tekst
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    # Tokenize **bold**, *italic*, `code`
    pattern = re.compile(r"(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)")
    pos = 0
    for m in pattern.finditer(text):
        if m.start() > pos:
            r = p.add_run()
            r.text = text[pos:m.start()]
            r.font.name = FONT_NAME
            r.font.size = Pt(font_size)
            r.font.color.rgb = base_color
        tok = m.group(0)
        r = p.add_run()
        r.font.name = FONT_NAME
        r.font.size = Pt(font_size)
        if tok.startswith("**") and tok.endswith("**"):
            r.text = tok[2:-2]
            r.font.bold = True
            r.font.color.rgb = bold_color or base_color
        elif tok.startswith("*") and tok.endswith("*"):
            r.text = tok[1:-1]
            r.font.italic = True
            r.font.color.rgb = base_color
        elif tok.startswith("`") and tok.endswith("`"):
            r.text = tok[1:-1]
            r.font.color.rgb = ACCENT_GOLD
        pos = m.end()
    if pos < len(text):
        r = p.add_run()
        r.text = text[pos:]
        r.font.name = FONT_NAME
        r.font.size = Pt(font_size)
        r.font.color.rgb = base_color


def set_slide_bg(slide, color):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_footer(slide, slide_num: int, total: int):
    # Subtiele scheidingslijn
    line = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0.65), Inches(6.98), Inches(12.03), Inches(0.015)
    )
    line.fill.solid()
    line.fill.fore_color.rgb = BORDER_SUBTLE
    line.line.fill.background()

    # Voettekst links
    tb = slide.shapes.add_textbox(Inches(0.65), Inches(7.04), Inches(8.0), Inches(0.32))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
    p = tf.paragraphs[0]
    r = p.add_run()
    r.text = "Gelaagdheid binnen D/s-relaties  |  Hans West · Kink-Aware Coach"
    r.font.name = FONT_NAME
    r.font.size = Pt(10)
    r.font.color.rgb = TEXT_MUTED

    # Slidenummer rechts
    tb_num = slide.shapes.add_textbox(Inches(11.4), Inches(7.04), Inches(1.28), Inches(0.32))
    tf_num = tb_num.text_frame
    tf_num.margin_left = tf_num.margin_top = tf_num.margin_right = tf_num.margin_bottom = 0
    p_num = tf_num.paragraphs[0]
    p_num.alignment = PP_ALIGN.RIGHT
    r_num = p_num.add_run()
    r_num.text = f"{slide_num} / {total}"
    r_num.font.name = FONT_NAME
    r_num.font.size = Pt(10)
    r_num.font.bold = True
    r_num.font.color.rgb = ACCENT_GOLD


def add_header(slide, part: str, title: str, subtitle: str = ""):
    # Deel-badge
    if part:
        short_part = re.sub(r"\s*\([^)]*\)\s*$", "", part).upper()
        badge = slide.shapes.add_textbox(Inches(0.65), Inches(0.38), Inches(12.0), Inches(0.3))
        tf_b = badge.text_frame
        tf_b.margin_left = tf_b.margin_top = tf_b.margin_right = tf_b.margin_bottom = 0
        p = tf_b.paragraphs[0]
        r = p.add_run()
        r.text = short_part
        r.font.name = FONT_NAME
        r.font.size = Pt(11)
        r.font.bold = True
        r.font.color.rgb = ACCENT_GOLD

    # Hoofdtitel
    tb = slide.shapes.add_textbox(Inches(0.65), Inches(0.68), Inches(12.03), Inches(0.68))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
    p = tf.paragraphs[0]
    add_formatted_runs(p, title, 28, TEXT_MAIN, ACCENT_GOLD)
    for run in p.runs:
        run.font.bold = True

    # Accentstreep onder titel
    bar = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0.65), Inches(1.36), Inches(1.4), Inches(0.045)
    )
    bar.fill.solid()
    bar.fill.fore_color.rgb = ACCENT_GOLD
    bar.line.fill.background()

    top_after = 1.56
    if subtitle:
        tb_sub = slide.shapes.add_textbox(Inches(0.65), Inches(1.48), Inches(12.0), Inches(0.4))
        tf_sub = tb_sub.text_frame
        tf_sub.word_wrap = True
        tf_sub.margin_left = tf_sub.margin_top = tf_sub.margin_right = tf_sub.margin_bottom = 0
        p_s = tf_sub.paragraphs[0]
        add_formatted_runs(p_s, subtitle, 15, TEXT_MUTED)
        top_after = 1.92
    return top_after


def render_title_slide(slide, data, total):
    set_slide_bg(slide, BG_DARK)

    # Decoratieve gelaagde balken aan de rechterkant (subtiele taart-metafoor: 3 lagen)
    layer_colors = [ACCENT_GOLD, ACCENT_ROSE, ACCENT_SAGE]
    labels = ["Here-and-Now", "Topping (D/s)", "Cake (Gelijkwaardigheid & weg)"]
    for idx, col in enumerate(layer_colors):
        rect = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE,
            Inches(9.55 + idx * 0.12),
            Inches(1.55 + idx * 1.45),
            Inches(3.25 - idx * 0.12),
            Inches(1.1),
        )
        rect.fill.solid()
        rect.fill.fore_color.rgb = col
        rect.line.fill.background()
        tf_r = rect.text_frame
        tf_r.word_wrap = True
        tf_r.vertical_anchor = MSO_ANCHOR.MIDDLE
        p_r = tf_r.paragraphs[0]
        p_r.alignment = PP_ALIGN.CENTER
        r = p_r.add_run()
        r.text = labels[idx]
        r.font.name = FONT_NAME
        r.font.size = Pt(13)
        r.font.bold = True
        r.font.color.rgb = BG_DARK

    # Label boven titel
    tb_top = slide.shapes.add_textbox(Inches(0.75), Inches(0.85), Inches(8.4), Inches(0.35))
    tf_top = tb_top.text_frame
    p = tf_top.paragraphs[0]
    r = p.add_run()
    r.text = "WORKSHOP · 90 MINUTEN"
    r.font.name = FONT_NAME
    r.font.size = Pt(13)
    r.font.bold = True
    r.font.color.rgb = ACCENT_GOLD

    # Titel
    tb_t = slide.shapes.add_textbox(Inches(0.75), Inches(1.25), Inches(8.4), Inches(1.4))
    tf_t = tb_t.text_frame
    tf_t.word_wrap = True
    p = tf_t.paragraphs[0]
    r = p.add_run()
    r.text = data["title"] or "Gelaagdheid binnen D/s-relaties"
    r.font.name = FONT_NAME
    r.font.size = Pt(40)
    r.font.bold = True
    r.font.color.rgb = TEXT_MAIN

    # Ondertitel
    if data["subtitle"]:
        tb_s = slide.shapes.add_textbox(Inches(0.75), Inches(2.55), Inches(8.2), Inches(0.95))
        tf_s = tb_s.text_frame
        tf_s.word_wrap = True
        p = tf_s.paragraphs[0]
        r = p.add_run()
        r.text = data["subtitle"]
        r.font.name = FONT_NAME
        r.font.size = Pt(18)
        r.font.color.rgb = TEXT_MUTED

    # Spelregels-kaart onderaan links
    blocks = extract_blocks(data["body_lines"])
    card = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.75), Inches(3.85), Inches(8.3), Inches(2.25)
    )
    card.fill.solid()
    card.fill.fore_color.rgb = CARD_BG
    card.line.color.rgb = BORDER_SUBTLE
    card.line.width = Pt(1)
    tf_c = card.text_frame
    tf_c.word_wrap = True
    tf_c.margin_left = Inches(0.28)
    tf_c.margin_right = Inches(0.28)
    tf_c.margin_top = Inches(0.22)
    tf_c.margin_bottom = Inches(0.2)

    first = True
    for b in blocks:
        if b["type"] == "subheading":
            p = tf_c.paragraphs[0] if first else tf_c.add_paragraph()
            first = False
            p.space_after = Pt(8)
            r = p.add_run()
            r.text = b["text"]
            r.font.name = FONT_NAME
            r.font.size = Pt(14)
            r.font.bold = True
            r.font.color.rgb = ACCENT_GOLD
        elif b["type"] == "list":
            for _, item in b["items"]:
                p = tf_c.paragraphs[0] if first else tf_c.add_paragraph()
                first = False
                p.space_after = Pt(6)
                r_b = p.add_run()
                r_b.text = "•  "
                r_b.font.name = FONT_NAME
                r_b.font.size = Pt(14)
                r_b.font.bold = True
                r_b.font.color.rgb = ACCENT_GOLD
                add_formatted_runs(p, item, 14, TEXT_MAIN, TEXT_MAIN)

    # Spreker
    tb_sp = slide.shapes.add_textbox(Inches(0.75), Inches(6.32), Inches(8.3), Inches(0.4))
    tf_sp = tb_sp.text_frame
    p = tf_sp.paragraphs[0]
    r = p.add_run()
    r.text = data["speaker"] or "Hans West | Kink-Aware Coach"
    r.font.name = FONT_NAME
    r.font.size = Pt(14)
    r.font.bold = True
    r.font.color.rgb = ACCENT_GOLD

    add_footer(slide, data["num"], total)


def render_table(slide, rows, top: float, max_height: float):
    n_rows = len(rows)
    n_cols = max(len(r) for r in rows)
    # Normaliseer rijen
    norm_rows = [r + [""] * (n_cols - len(r)) for r in rows]

    # Kies leesbare lettergrootte op basis van aantal rijen
    if n_rows >= 6:
        font_sz = 12
        row_h = min(0.78, max_height / n_rows)
    elif n_rows == 5:
        font_sz = 13
        row_h = min(0.88, max_height / n_rows)
    else:
        font_sz = 14
        row_h = min(1.05, max_height / n_rows)

    tbl_h = min(max_height, row_h * n_rows)
    tbl_shape = slide.shapes.add_table(
        n_rows, n_cols, Inches(0.65), Inches(top), Inches(12.03), Inches(tbl_h)
    )
    tbl = tbl_shape.table

    # Kolombreedtes slim verdelen
    total_w = 12.03
    if n_cols == 2:
        widths = [total_w * 0.5, total_w * 0.5]
    elif n_cols == 3:
        widths = [total_w * 0.24, total_w * 0.34, total_w * 0.42]
    elif n_cols == 4:
        widths = [total_w * 0.22, total_w * 0.20, total_w * 0.40, total_w * 0.18]
    else:
        widths = [total_w / n_cols] * n_cols

    for c_idx, w in enumerate(widths):
        tbl.columns[c_idx].width = Inches(w)

    for r_idx, row in enumerate(norm_rows):
        for c_idx, val in enumerate(row):
            cell = tbl.cell(r_idx, c_idx)
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            cell.margin_left = Inches(0.14)
            cell.margin_right = Inches(0.14)
            cell.margin_top = Inches(0.08)
            cell.margin_bottom = Inches(0.08)

            cell.fill.solid()
            if r_idx == 0:
                # Speciale kleuraccenten bij 2-koloms contrasttabellen
                upper_val = val.upper()
                if "OPBOUWEND" in upper_val or "SCHITTEREN" in upper_val:
                    cell.fill.fore_color.rgb = RGBColor(0x24, 0x3D, 0x36)
                elif "ONDERMIJNEND" in upper_val or "INSCHIKKEN" in upper_val:
                    cell.fill.fore_color.rgb = RGBColor(0x42, 0x26, 0x24)
                else:
                    cell.fill.fore_color.rgb = HEADER_BG
            else:
                cell.fill.fore_color.rgb = CARD_BG if r_idx % 2 == 1 else CARD_ALT

            tf = cell.text_frame
            tf.word_wrap = True
            p = tf.paragraphs[0]
            p.space_before = Pt(0)
            p.space_after = Pt(0)
            if r_idx == 0:
                add_formatted_runs(p, val, font_sz, ACCENT_GOLD, ACCENT_GOLD)
                for run in p.runs:
                    run.font.bold = True
            else:
                bold_c = ACCENT_GOLD if c_idx == 0 else TEXT_MAIN
                add_formatted_runs(p, val, font_sz, TEXT_MAIN, bold_c)

    return top + tbl_h + 0.22


def render_content_slide(slide, data, total):
    set_slide_bg(slide, BG_DARK)
    title = data["title"] or data["label"]
    cur_y = add_header(slide, data["part"], title, data["subtitle"])

    blocks = extract_blocks(data["body_lines"])
    max_y = 6.82

    # Reserveer ruimte onderaan als er een callout-blok is
    has_callout = any(b["type"] == "callout" for b in blocks)
    callout_reserve = 1.05 if has_callout else 0.0

    # Tel aantal niet-callout blokken voor inschatting van beschikbare hoogte
    for idx, b in enumerate(blocks):
        btype = b["type"]

        if btype == "pills":
            items = b["items"]
            gap = 0.14
            pill_w = (12.03 - gap * (len(items) - 1)) / max(1, len(items))
            for p_idx, item in enumerate(items):
                pill = slide.shapes.add_shape(
                    MSO_SHAPE.ROUNDED_RECTANGLE,
                    Inches(0.65 + p_idx * (pill_w + gap)),
                    Inches(cur_y),
                    Inches(pill_w),
                    Inches(0.46),
                )
                pill.fill.solid()
                pill.fill.fore_color.rgb = CARD_ALT
                pill.line.color.rgb = ACCENT_GOLD
                pill.line.width = Pt(1)
                tf = pill.text_frame
                tf.vertical_anchor = MSO_ANCHOR.MIDDLE
                p = tf.paragraphs[0]
                p.alignment = PP_ALIGN.CENTER
                r = p.add_run()
                r.text = item
                r.font.name = FONT_NAME
                r.font.size = Pt(13)
                r.font.bold = True
                r.font.color.rgb = TEXT_MAIN
            cur_y += 0.62

        elif btype == "table":
            avail = max(1.8, max_y - callout_reserve - cur_y)
            cur_y = render_table(slide, b["rows"], cur_y, avail)

        elif btype == "subheading":
            tb = slide.shapes.add_textbox(Inches(0.65), Inches(cur_y), Inches(12.03), Inches(0.36))
            tf = tb.text_frame
            tf.word_wrap = True
            tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
            p = tf.paragraphs[0]
            r = p.add_run()
            r.text = b["text"]
            r.font.name = FONT_NAME
            r.font.size = Pt(15)
            r.font.bold = True
            r.font.color.rgb = ACCENT_GOLD
            cur_y += 0.36

        elif btype == "list":
            items = b["items"]
            # Bepaal of er nog meer grote blokken volgen
            remaining_blocks = len(blocks) - idx - 1
            avail = max(1.0, max_y - (callout_reserve if remaining_blocks > 0 else 0) - cur_y)
            # Schat hoogte op basis van aantal items
            total_chars = sum(len(t) for _, t in items)
            font_sz = 14 if (len(items) >= 5 or total_chars > 420 or remaining_blocks >= 2) else 16
            est_lines = sum(max(1, (len(t) // 85) + 1) for _, t in items)
            box_h = min(avail, max(0.6, est_lines * (0.34 if font_sz == 14 else 0.42) + 0.25))

            card = slide.shapes.add_shape(
                MSO_SHAPE.ROUNDED_RECTANGLE,
                Inches(0.65),
                Inches(cur_y),
                Inches(12.03),
                Inches(box_h),
            )
            card.fill.solid()
            card.fill.fore_color.rgb = CARD_BG
            card.line.color.rgb = BORDER_SUBTLE
            card.line.width = Pt(1)
            tf = card.text_frame
            tf.word_wrap = True
            tf.margin_left = Inches(0.24)
            tf.margin_right = Inches(0.24)
            tf.margin_top = Inches(0.14)
            tf.margin_bottom = Inches(0.12)

            for i_idx, (kind, text) in enumerate(items):
                p = tf.paragraphs[0] if i_idx == 0 else tf.add_paragraph()
                p.space_after = Pt(6 if font_sz == 14 else 9)
                if kind == "subbullet":
                    p.level = 1
                    prefix = "    ◦  "
                elif kind == "bullet":
                    prefix = "•  "
                else:
                    prefix = f"{kind}  "
                r_p = p.add_run()
                r_p.text = prefix
                r_p.font.name = FONT_NAME
                r_p.font.size = Pt(font_sz)
                r_p.font.bold = True
                r_p.font.color.rgb = ACCENT_GOLD
                add_formatted_runs(p, text, font_sz, TEXT_MAIN, TEXT_MAIN)

            cur_y += box_h + 0.16

        elif btype == "divider":
            line = slide.shapes.add_shape(
                MSO_SHAPE.RECTANGLE, Inches(0.65), Inches(cur_y + 0.04), Inches(12.03), Inches(0.015)
            )
            line.fill.solid()
            line.fill.fore_color.rgb = BORDER_SUBTLE
            line.line.fill.background()
            cur_y += 0.18

        elif btype == "callout":
            box_y = max(cur_y, max_y - 0.98)
            box_h = min(0.96, max_y - box_y + 0.05)
            box = slide.shapes.add_shape(
                MSO_SHAPE.ROUNDED_RECTANGLE,
                Inches(0.65),
                Inches(box_y),
                Inches(12.03),
                Inches(box_h),
            )
            box.fill.solid()
            box.fill.fore_color.rgb = RGBColor(0x28, 0x24, 0x1E)
            box.line.color.rgb = ACCENT_GOLD
            box.line.width = Pt(1.25)

            tf = box.text_frame
            tf.word_wrap = True
            tf.vertical_anchor = MSO_ANCHOR.MIDDLE
            tf.margin_left = Inches(0.24)
            tf.margin_right = Inches(0.24)
            tf.margin_top = Inches(0.1)
            tf.margin_bottom = Inches(0.1)
            p = tf.paragraphs[0]
            r_l = p.add_run()
            r_l.text = f"{b['label']}:  "
            r_l.font.name = FONT_NAME
            r_l.font.size = Pt(14)
            r_l.font.bold = True
            r_l.font.color.rgb = ACCENT_GOLD
            add_formatted_runs(p, b["text"], 14, TEXT_MAIN, ACCENT_GOLD)
            cur_y = box_y + box_h + 0.14

        elif btype == "paragraph":
            txt = b["text"]
            is_small_note = txt.startswith("*(") and txt.endswith(")*")
            font_sz = 12 if is_small_note else (20 if len(blocks) == 1 else 15)
            color = TEXT_MUTED if is_small_note else TEXT_MAIN
            est_h = max(0.38, ((len(txt) // 90) + 1) * (0.28 if font_sz <= 15 else 0.42))
            if len(blocks) == 1:
                cur_y = 3.1
                est_h = 1.4
            tb = slide.shapes.add_textbox(Inches(0.65), Inches(cur_y), Inches(12.03), Inches(est_h))
            tf = tb.text_frame
            tf.word_wrap = True
            tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
            p = tf.paragraphs[0]
            if len(blocks) == 1:
                p.alignment = PP_ALIGN.CENTER
            add_formatted_runs(p, txt, font_sz, color, ACCENT_GOLD)
            cur_y += est_h + 0.12

    add_footer(slide, data["num"], total)


def build_deck():
    md_text = MD_PATH.read_text(encoding="utf-8")
    slides_data = parse_markdown_slides(md_text)

    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    total = len(slides_data)
    for data in slides_data:
        slide = prs.slides.add_slide(blank_layout)
        if data["num"] == 1:
            render_title_slide(slide, data, total)
        else:
            render_content_slide(slide, data, total)

        # Sprekersnotities toevoegen aan PowerPoint-notitieveld
        if data["notes"]:
            notes_slide = slide.notes_slide
            notes_slide.notes_text_frame.text = data["notes"]

    prs.save(OUT_PATH)
    print(f"Opgeslagen: {OUT_PATH} ({total} slides)")


if __name__ == "__main__":
    build_deck()
