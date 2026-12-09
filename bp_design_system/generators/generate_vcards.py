#!/usr/bin/env python3
"""bPlugins printable vCards — 3.5 x 2 in business cards with a scannable vCard QR code.

Each variant ships front + back with 1/8 in bleed (artboard 3.75 x 2.25 in, trim 3.5 x 2 in),
plus A4 print sheets (10-up, crop marks) and the matching contact.vcf.
Edit the CONTACT block and re-run to personalise.
"""
import os, re
import xml.dom.minidom
import segno

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/vcard"
SHEETS = os.path.join(ODIR, "print_sheets")
os.makedirs(SHEETS, exist_ok=True)

# ---- CONTACT (edit these) -------------------------------------------------
FIRST, LAST = "Abu Hayat", "Polash"
NAME, TITLE, ORG = f"{FIRST} {LAST}", "WordPress Developer", "bPlugins"
EMAIL, PHONE, PHONE_E164, SITE = "hello@bplugins.com", "+880 1712 345 678", "+8801712345678", "bplugins.com"
# ---------------------------------------------------------------------------

VCARD = "\r\n".join([
    "BEGIN:VCARD", "VERSION:3.0",
    f"N:{LAST};{FIRST};;;", f"FN:{NAME}", f"ORG:{ORG}", f"TITLE:{TITLE}",
    f"TEL;TYPE=CELL:{PHONE_E164}", f"EMAIL;TYPE=WORK:{EMAIL}", f"URL:https://{SITE}",
    "END:VCARD",
])

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_WO = MARK.replace("#146EF5", "#FFFFFF")  # white body, orange piece (on brand blue)
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H, B = 3500, 2000, 125          # trim size and bleed, 1000 units per inch
BG = f'x="{-B}" y="{-B}" width="{W + 2 * B}" height="{H + 2 * B}"'

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gBrandV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#18D4FD"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gDiag" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
"""

MOTIF_TILE = f"""
    <pattern id="vcMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.33)">
      <g transform="translate(160 140) rotate(-6) scale(8)" opacity="0.14">{MARK}</g>
      <g transform="translate(1250 300) rotate(8 145 145)" stroke="#146EF5" stroke-width="16"
         fill="none" opacity="0.16">
        <rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>
        <rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/>
      </g>
      <g transform="translate(1600 1450)" opacity="0.16">
        <circle r="160" fill="none" stroke="#FF7A00" stroke-width="16"/>
        <path d="M-40 -70 L80 0 L-40 70 Z" fill="#FF7A00"/>
      </g>
      <g transform="translate(380 1750) rotate(4)" stroke="#146EF5" stroke-width="14" fill="none"
         stroke-linejoin="round" opacity="0.14">
        <path d="M0 -170 L147 -85 L147 85 L0 170 L-147 85 L-147 -85 Z"/>
        <path d="M-147 -85 L0 0 L147 -85 M0 0 L0 170"/>
      </g>
    </pattern>
"""


def qr_path(error):
    """QR modules as one vector path (1 unit = 1 module, no quiet zone). Returns (d, size)."""
    q = segno.make(VCARD, error=error, micro=False)
    rows = [list(r) for r in q.matrix]
    n = len(rows)
    d = []
    for y, row in enumerate(rows):
        x = 0
        while x < n:
            if row[x]:
                start = x
                while x < n and row[x]:
                    x += 1
                d.append(f"M{start} {y}h{x - start}v1h{start - x}z")
            else:
                x += 1
    return "".join(d), n


QR_M, N_M = qr_path("m")   # compact code for the small front QR
QR_H, N_H = qr_path("h")   # high error correction so the mark can sit in the centre


def qr(x, y, size, color="#070127", logo=False):
    """QR code whose modules fill a size x size square at (x, y). Quiet zone is the caller's job."""
    d, n = (QR_H, N_H) if logo else (QR_M, N_M)
    k = size / n
    out = f'<g transform="translate({x} {y}) scale({k:.4f})"><path d="{d}" fill="{color}"/></g>'
    if logo:
        hole = 13 * k                    # 13 of 77 modules ≈ 2.9 % of the area — well within level H
        cx, cy = x + size / 2, y + size / 2
        out += (f'<rect x="{cx - hole / 2:.1f}" y="{cy - hole / 2:.1f}" width="{hole:.1f}" height="{hole:.1f}" '
                f'rx="{hole * 0.22:.1f}" fill="#FFFFFF"/>' + mark_at(cx, cy + hole * 0.02, hole * 0.72 / 37.5))
    return out


def qr_tile(x, y, size, pad, fill="#FFFFFF", stroke=None, logo=False, rx=None):
    """White tile with the QR inset by `pad` (the quiet zone, ≥ 4 modules)."""
    st = f' stroke="{stroke}" stroke-width="5"' if stroke else ""
    r = rx if rx is not None else pad * 0.9
    return (f'<rect x="{x}" y="{y}" width="{size}" height="{size}" rx="{r:.0f}" fill="{fill}"{st}/>'
            + qr(x + pad, y + pad, size - 2 * pad, logo=logo))


def mark_at(cx, cy, s, opacity=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s:.4f})" '
            f'opacity="{opacity}">{which}</g>')


def lockup_at(cx, cy, s, word=WORD_DARK, mk=MARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{mk}{word}</g>'


def txt(x, y, size, content, fill, weight=600, ls=0, anchor="start", op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')


def contacts(x, y0, fill, op=1, size=86, gap=122):
    return "\n  ".join(txt(x, y0 + i * gap, size, line, fill, 500, 2, "start", op)
                       for i, line in enumerate((EMAIL, PHONE, SITE)))


def card(title, body, extra_defs=""):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="3.75in" height="2.25in" viewBox="{-B} {-B} {W + 2 * B} {H + 2 * B}">
  <title>{title}</title>
  <desc>Trim 3.5 x 2 in; 0.125 in bleed on every side. The QR code stores a vCard for {NAME}.</desc>
  <defs>{GRADS}{extra_defs}</defs>
{body}
</svg>
"""


CAPTION = "SCAN TO SAVE CONTACT"
FILES, DEFS = {}, {}

# ---------------------------------------------------------------- 01 classic
FILES["01-classic-front.svg"] = card("bPlugins vCard 01 — classic, front", f"""
  <rect {BG} fill="#FFFFFF"/>
  <g transform="translate(250 230) scale(2.8)">{MARK}{WORD_DARK}</g>
  {txt(250, 960, 175, NAME, "#070127", 700)}
  {txt(250, 1110, 92, TITLE, "#485781", 500, 4)}
  {contacts(250, 1440, "#485781")}
  {qr_tile(2330, 330, 940, 110, stroke="#DCE4F5")}
  {txt(2800, 1400, 58, CAPTION, "#8FA3D0", 700, 9, "middle")}
  <rect x="{-B}" y="{H - 45}" width="{W + 2 * B}" height="{45 + B}" fill="url(#gBrand)"/>""")
FILES["01-classic-back.svg"] = card("bPlugins vCard 01 — classic, back", f"""
  <rect {BG} fill="#070127"/>
  {lockup_at(1750, 900, 9, WORD_WHITE)}
  <rect x="1500" y="1230" width="500" height="30" rx="15" fill="url(#gBrand)"/>
  {txt(1750, 1550, 90, SITE, "#8FA3D0", 500, 20, "middle")}""")

# ---------------------------------------------------------------- 02 navy
FILES["02-navy-front.svg"] = card("bPlugins vCard 02 — navy, front", f"""
  <rect {BG} fill="#070127"/>
  <g transform="translate(250 230) scale(2.8)">{MARK}{WORD_WHITE}</g>
  {txt(250, 960, 175, NAME, "#FFFFFF", 700)}
  {txt(250, 1110, 92, TITLE, "#8FA3D0", 500, 4)}
  {contacts(250, 1440, "#C7D2F0", .92)}
  {qr_tile(2330, 330, 940, 110)}
  {txt(2800, 1400, 58, CAPTION, "#8FA3D0", 700, 9, "middle")}
  <rect x="{W - 40}" y="{-B}" width="{40 + B}" height="{H + 2 * B}" fill="url(#gBrandV)"/>""")
FILES["02-navy-back.svg"] = card("bPlugins vCard 02 — navy, back", f"""
  <rect {BG} fill="#146EF5"/>
  {mark_at(600, 1000, 45, 1, MARK_WO)}
  <g transform="translate(1650 830) scale(8.5)">{WORD_WHITE}</g>
  {txt(2720, 1550, 90, SITE, "#FFFFFF", 500, 20, "middle", .85)}""")

# ---------------------------------------------------------------- 03 split panel
FILES["03-split-front.svg"] = card("bPlugins vCard 03 — split panel, front", f"""
  <rect {BG} fill="#FFFFFF"/>
  <rect x="{-B}" y="{-B}" width="{1250 + B}" height="{H + 2 * B}" fill="#146EF5"/>
  <rect x="1235" y="{-B}" width="30" height="{H + 2 * B}" fill="url(#gBrandV)"/>
  {qr_tile(185, 290, 880, 100, rx=70)}
  {txt(625, 1360, 60, "SCAN TO SAVE", "#FFFFFF", 700, 9, "middle")}
  {txt(625, 1450, 60, "MY CONTACT", "#FFFFFF", 700, 9, "middle", .8)}
  {mark_at(625, 1690, 3.4, 1, MARK_WO)}
  <g transform="translate(1500 290) scale(1.9)">{MARK}{WORD_DARK}</g>
  {txt(1500, 900, 165, NAME, "#070127", 700)}
  {txt(1500, 1045, 90, TITLE, "#485781", 500, 4)}
  {contacts(1500, 1390, "#485781")}""")
FILES["03-split-back.svg"] = card("bPlugins vCard 03 — split panel, back", f"""
  <rect {BG} fill="#070127"/>
  <rect x="{-B}" y="{-B}" width="{W + 2 * B}" height="{40 + B}" fill="url(#gBrand)"/>
  <rect x="{-B}" y="{H - 40}" width="{W + 2 * B}" height="{40 + B}" fill="url(#gBrand)"/>
  {txt(1750, 1090, 320, "#bplugins", "#FFFFFF", 700, 10, "middle")}""")

# ---------------------------------------------------------------- 04 QR hero (big code on the back)
FILES["04-qr-hero-front.svg"] = card("bPlugins vCard 04 — QR hero, front", f"""
  <rect {BG} fill="#FFFFFF"/>
  <rect x="2900" y="{-B}" width="{600 + B}" height="{H + 2 * B}" fill="#F6F9FF"/>
  <rect x="2900" y="{-B}" width="{600 + B}" height="{H + 2 * B}" fill="url(#vcMotifs)"/>
  <rect x="2900" y="{-B}" width="4" height="{H + 2 * B}" fill="#DCE4F5"/>
  <g transform="translate(250 230) scale(2.8)">{MARK}{WORD_DARK}</g>
  {txt(250, 960, 175, NAME, "#070127", 700)}
  {txt(250, 1110, 92, TITLE, "#485781", 500, 4)}
  {contacts(250, 1440, "#485781")}
  {txt(2600, 1810, 56, "QR CODE ON THE BACK →", "#8FA3D0", 700, 8, "end")}""", MOTIF_TILE)
FILES["04-qr-hero-back.svg"] = card("bPlugins vCard 04 — QR hero, back", f"""
  <rect {BG} fill="#F6F9FF"/>
  <rect {BG} fill="url(#vcMotifs)"/>
  {qr_tile(1025, 180, 1450, 150, stroke="#DCE4F5", logo=True, rx=110)}
  {txt(1750, 1830, 62, CAPTION, "#485781", 700, 10, "middle")}""", MOTIF_TILE)

# ---------------------------------------------------------------- 05 gradient
FILES["05-gradient-front.svg"] = card("bPlugins vCard 05 — gradient, front", f"""
  <rect {BG} fill="#FFFFFF"/>
  <path d="M2450 {-B} L{W + B} {-B} L{W + B} 720 Z" fill="url(#gDiag)"/>
  {mark_at(3180, 230, 5.5, 1, MARK_MONO)}
  <g transform="translate(250 230) scale(2.8)">{MARK}{WORD_DARK}</g>
  {txt(250, 960, 175, NAME, "#070127", 700)}
  {txt(250, 1110, 92, TITLE, "#485781", 500, 4)}
  {contacts(250, 1440, "#485781")}
  <rect x="2490" y="930" width="840" height="840" rx="100" fill="url(#gDiag)"/>
  {qr_tile(2510, 950, 800, 95, rx=82)}""")
FILES["05-gradient-back.svg"] = card("bPlugins vCard 05 — gradient, back", f"""
  <rect {BG} fill="url(#gDiag)"/>
  {lockup_at(1750, 900, 9, WORD_WHITE, MARK_MONO)}
  {txt(1750, 1550, 90, SITE, "#FFFFFF", 500, 20, "middle", .85)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote vcard/{name} ({len(content) / 1024:.0f} KB)")

open(os.path.join(ODIR, "contact.vcf"), "w", newline="").write(VCARD + "\r\n")
print("wrote vcard/contact.vcf")

# ---------------------------------------------------------------- A4 print sheets, 10-up
MM = 1000 / 25.4                     # units per mm (1000 units = 1 in)
CW, CH = W + 2 * B, H + 2 * B        # one card incl. bleed: 3.75 x 2.25 in
SW, SH = 210 * MM, 297 * MM
COLS, ROWS = 2, 5
X0 = (SW - COLS * CW) / 2
Y0 = (SH - ROWS * CH) / 2


def sheet(card_svg, title):
    inner = card_svg.split(">", 1)[1].rsplit("</svg>", 1)[0]
    inner = re.sub(r"<title>.*?</title>|<desc>.*?</desc>", "", inner, flags=re.S)
    cells, marks = [], []
    for r in range(ROWS):
        for c in range(COLS):
            x, y = X0 + c * CW, Y0 + r * CH
            cells.append(f'<use href="#card" x="{x:.1f}" y="{y:.1f}" width="{CW}" height="{CH}"/>')
    # crop marks on the trim lines, drawn in the page margin only
    L = 110
    xs = sorted({X0 + c * CW + B for c in range(COLS)} | {X0 + c * CW + B + W for c in range(COLS)})
    ys = sorted({Y0 + r * CH + B for r in range(ROWS)} | {Y0 + r * CH + B + H for r in range(ROWS)})
    for x in xs:
        marks.append(f'<line x1="{x:.1f}" y1="{Y0 - L:.1f}" x2="{x:.1f}" y2="{Y0 - 15:.1f}"/>')
        marks.append(f'<line x1="{x:.1f}" y1="{Y0 + ROWS * CH + 15:.1f}" x2="{x:.1f}" y2="{Y0 + ROWS * CH + L:.1f}"/>')
    for y in ys:
        marks.append(f'<line x1="{X0 - L:.1f}" y1="{y:.1f}" x2="{X0 - 15:.1f}" y2="{y:.1f}"/>')
        marks.append(f'<line x1="{X0 + COLS * CW + 15:.1f}" y1="{y:.1f}" x2="{X0 + COLS * CW + L:.1f}" y2="{y:.1f}"/>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 {SW:.1f} {SH:.1f}">
  <title>{title}</title>
  <desc>A4, 10 cards (2 x 5), each with bleed. Print at 100 % / actual size, then cut on the crop marks.</desc>
  <defs><symbol id="card" viewBox="{-B} {-B} {CW} {CH}">{inner}</symbol></defs>
  <rect width="{SW:.1f}" height="{SH:.1f}" fill="#FFFFFF"/>
  {"".join(cells)}
  <g stroke="#000000" stroke-width="3">{"".join(marks)}</g>
</svg>
"""


for name, content in FILES.items():
    stem = name[:-4]
    out = os.path.join(SHEETS, f"{stem}-a4.svg")
    open(out, "w").write(sheet(content, f"bPlugins vCard print sheet — {stem}"))
    xml.dom.minidom.parse(out)
print(f"wrote {len(FILES)} A4 print sheets in vcard/print_sheets/")
print("done, all valid XML")
