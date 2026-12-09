#!/usr/bin/env python3
"""bPlugins notebook covers (A5) + notepad sheets."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/notebook"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_WHITE = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', MARK)
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 5830, 8270  # A5 at 1000 units per inch
CX = W / 2

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gDiag" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
"""

def mark_at(cx, cy, s, op=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{op}">{which}</g>')

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle", op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def sheet(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="5.83in" height="8.27in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}</defs>\n{body}\n</svg>\n')

MOTIF_TILE = f"""
    <pattern id="nbMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.9)">
      <g transform="translate(160 140) rotate(-6) scale(8)" opacity="0.13">{MARK}</g>
      <g transform="translate(1250 300) rotate(8 145 145)" stroke="#146EF5" stroke-width="16"
         fill="none" opacity="0.15">
        <rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>
        <rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/>
      </g>
      <text x="640" y="1250" font-family="Menlo, Consolas, monospace" font-size="320"
            fill="#485781" opacity="0.13" transform="rotate(-6 640 1250)">{{ }}</text>
      <g transform="translate(1600 1450)" opacity="0.15">
        <circle r="160" fill="none" stroke="#FF7A00" stroke-width="16"/>
        <path d="M-40 -70 L80 0 L-40 70 Z" fill="#FF7A00"/>
      </g>
      <g transform="translate(380 1750) rotate(4)" stroke="#146EF5" stroke-width="14" fill="none"
         stroke-linejoin="round" opacity="0.13">
        <path d="M0 -170 L147 -85 L147 85 L0 170 L-147 85 L-147 -85 Z"/>
        <path d="M-147 -85 L0 0 L147 -85 M0 0 L0 170"/>
      </g>
      <g transform="translate(1850 800) rotate(10)" fill="#485781" opacity="0.12">
        <ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>
        <rect x="40" y="-120" width="16" height="245" rx="8"/>
        <path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/>
      </g>
    </pattern>
"""

FILES = {}

FILES["01-classic-navy.svg"] = sheet("bPlugins notebook cover 01 — classic navy, A5", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <rect width="350" height="{H}" fill="#05011c"/>
  {mark_at(5200, 7400, 90, 0.08, MARK_WHITE)}
  <rect x="{W - 460}" width="100" height="{H}" fill="#FF7A00" opacity="0.92"/>
  {lockup_at(CX, 3800, 13, WORD_WHITE)}
  <rect x="{CX - 350}" y="4330" width="700" height="40" rx="20" fill="url(#gBrand)"/>
  {txt(CX, 4800, 140, "NOTES", "#8FA3D0", 600, 50)}""")

FILES["02-icon-field.svg"] = sheet("bPlugins notebook cover 02 — icon field, A5", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#nbMotifs)"/>
  <rect x="{CX - 1650}" y="3620" width="3300" height="1030" rx="515" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="8"/>
  {lockup_at(CX, 4135, 13)}""", MOTIF_TILE)

FILES["03-big-mark.svg"] = sheet("bPlugins notebook cover 03 — big mark, A5", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {mark_at(4600, 1800, 110)}
  <g transform="translate(500 6540) scale(9)">{MARK}{WORD_DARK}</g>
  {txt(500, 7360, 150, "bplugins.com", "#485781", 500, 20, "start", 0.8)}
  <rect x="0" y="{H - 60}" width="{W}" height="60" fill="url(#gBrand)"/>""")

FILES["04-think-build-ship.svg"] = sheet("bPlugins notebook cover 04 — think build ship, A5", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {txt(600, 3100, 720, "THINK.", "#FFFFFF", 700, 10, "start")}
  {txt(600, 3900, 720, "BUILD.", "#FFFFFF", 700, 10, "start")}
  {txt(600, 4700, 720, "SHIP", "#FFFFFF", 700, 10, "start")}
  {mark_at(2760, 4520, 14)}
  <rect x="610" y="5100" width="1100" height="52" rx="26" fill="url(#gBrand)"/>
  {txt(600, 7750, 150, "bplugins.com", "#8FA3D0", 500, 20, "start")}""")

FILES["05-gradient.svg"] = sheet("bPlugins notebook cover 05 — gradient, A5", f"""
  <rect width="{W}" height="{H}" fill="url(#gDiag)"/>
  <g transform="translate({CX - 99.7 * 12:.1f} {3900 - 20 * 12:.1f}) scale(12)">{MARK_MONO}{WORD_WHITE}</g>
  {txt(CX, 4700, 150, "bplugins.com", "#FFFFFF", 500, 25, "middle", 0.85)}""")

# ------------------------------------------------------------- notepad sheets
def pad_frame(body_rows):
    return (f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>'
            f'<g transform="translate(500 330) scale(3.5)">{MARK}{WORD_DARK}</g>'
            + txt(W - 500, 520, 120, "bplugins.com", "#8FA3D0", 500, 10, "end")
            + f'<rect x="500" y="740" width="{W - 1000}" height="4" fill="#DCE4F5"/>'
            + body_rows
            + f'<rect x="0" y="{H - 40}" width="{W}" height="40" fill="url(#gBrand)"/>')

lines = "".join(
    f'<rect x="500" y="{y}" width="{W - 1000}" height="4" fill="#DCE4F5"/>'
    for y in range(1240, 7900, 320))
FILES["notepad-lined.svg"] = sheet("bPlugins notepad — ruled sheet, A5", pad_frame(lines))

dots = []
for gy in range(1100, 7950, 200):
    row = "".join(f'<circle cx="{gx}" cy="{gy}" r="7" fill="#C9D2E4"/>'
                  for gx in range(500, W - 460, 200))
    dots.append(row)
FILES["notepad-dotgrid.svg"] = sheet("bPlugins notepad — dot grid sheet, A5", pad_frame("".join(dots)))

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote notebook/{name} ({len(content)/1024:.0f} KB)")
print("done, all valid XML")
