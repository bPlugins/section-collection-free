#!/usr/bin/env python3
"""bPlugins business cards — 3.5 x 2 in, front + back per variant."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/business_card"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_WHITE = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', MARK)
MARK_WO = MARK.replace("#146EF5", "#FFFFFF")   # white body, orange piece
# monochrome for gradient/photo grounds: solid white body, accent piece translucent white
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 3500, 2000

NAME, TITLE = "Abu Hayat Polash", "WordPress Developer"
EMAIL, PHONE, SITE = "hello@bplugins.com", "+880 1712 345 678", "bplugins.com"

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

def mark_at(cx, cy, s, opacity=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{opacity}">{which}</g>')

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="start", op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def contacts(x, y0, fill, op=1):
    return "\n  ".join(txt(x, y0 + i * 130, 90, line, fill, 500, 2, "start", op)
                       for i, line in enumerate((EMAIL, PHONE, SITE)))

def card(title, body, extra_defs=""):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="3.5in" height="2in" viewBox="0 0 {W} {H}">
  <title>{title}</title>
  <defs>{GRADS}{extra_defs}</defs>
{body}
</svg>
"""

MOTIF_TILE = f"""
    <pattern id="cardMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.33)">
      <g transform="translate(160 140) rotate(-6) scale(8)" opacity="0.14">{MARK}</g>
      <g transform="translate(1250 300) rotate(8 145 145)" stroke="#146EF5" stroke-width="16"
         fill="none" opacity="0.16">
        <rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>
        <rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/>
      </g>
      <text x="640" y="1250" font-family="Menlo, Consolas, monospace" font-size="320"
            fill="#485781" opacity="0.14" transform="rotate(-6 640 1250)">{{ }}</text>
      <g transform="translate(1600 1450)" opacity="0.16">
        <circle r="160" fill="none" stroke="#FF7A00" stroke-width="16"/>
        <path d="M-40 -70 L80 0 L-40 70 Z" fill="#FF7A00"/>
      </g>
      <g transform="translate(380 1750) rotate(4)" stroke="#146EF5" stroke-width="14" fill="none"
         stroke-linejoin="round" opacity="0.14">
        <path d="M0 -170 L147 -85 L147 85 L0 170 L-147 85 L-147 -85 Z"/>
        <path d="M-147 -85 L0 0 L147 -85 M0 0 L0 170"/>
      </g>
      <g transform="translate(1850 800) rotate(10)" fill="#485781" opacity="0.13">
        <ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>
        <rect x="40" y="-120" width="16" height="245" rx="8"/>
        <path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/>
      </g>
    </pattern>
"""

FILES = {}

# 01 classic light
FILES["01-classic-front.svg"] = card("bPlugins business card 01 — classic, front", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <g transform="translate(250 220) scale(3)">{MARK}{WORD_DARK}</g>
  {txt(250, 1020, 190, NAME, "#070127", 700)}
  {txt(250, 1190, 100, TITLE, "#485781", 500, 4)}
  {contacts(250, 1500, "#485781")}
  <rect x="{W - 50}" y="0" width="50" height="{H}" fill="url(#gBrandV)"/>
  {mark_at(3020, 1560, 10, 0.06)}""")
FILES["01-classic-back.svg"] = card("bPlugins business card 01 — classic, back", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {lockup_at(1750, 900, 9, WORD_WHITE)}
  <rect x="1500" y="1230" width="500" height="30" rx="15" fill="url(#gBrand)"/>
  {txt(1750, 1550, 90, SITE, "#8FA3D0", 500, 20, "middle")}""")

# 02 navy
FILES["02-navy-front.svg"] = card("bPlugins business card 02 — navy, front", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <g transform="translate(250 220) scale(3)">{MARK}{WORD_WHITE}</g>
  {txt(250, 1020, 190, NAME, "#FFFFFF", 700)}
  {txt(250, 1190, 100, TITLE, "#8FA3D0", 500, 4)}
  {contacts(250, 1500, "#C7D2F0", .9)}
  <rect x="0" y="{H - 50}" width="{W}" height="50" fill="url(#gBrand)"/>""")
FILES["02-navy-back.svg"] = card("bPlugins business card 02 — navy, back", f"""
  <rect width="{W}" height="{H}" fill="#146EF5"/>
  {mark_at(600, 1000, 45, 1, MARK_WO)}
  <g transform="translate(1735 820) scale(9)">{WORD_WHITE.replace('M62.3039', 'M62.3039')}</g>
  {txt(2400, 1550, 90, SITE, "#FFFFFF", 500, 20, "middle", .85)}""")

# 03 split panel
FILES["03-split-front.svg"] = card("bPlugins business card 03 — split panel, front", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <rect width="1100" height="{H}" fill="#146EF5"/>
  <rect x="1085" width="30" height="{H}" fill="url(#gBrandV)"/>
  {mark_at(550, 1000, 14, 1, MARK_WO)}
  {txt(1350, 870, 180, NAME, "#070127", 700)}
  {txt(1350, 1030, 100, TITLE, "#485781", 500, 4)}
  {contacts(1350, 1400, "#485781")}""")
FILES["03-split-back.svg"] = card("bPlugins business card 03 — split panel, back", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <rect x="0" y="0" width="{W}" height="40" fill="url(#gBrand)"/>
  <rect x="0" y="{H - 40}" width="{W}" height="40" fill="url(#gBrand)"/>
  {txt(1750, 1090, 320, "#bplugins", "#FFFFFF", 700, 10, "middle")}""")

# 04 icon field
FILES["04-icon-front.svg"] = card("bPlugins business card 04 — icon field, front", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <rect x="2900" y="0" width="600" height="{H}" fill="#F6F9FF"/>
  <rect x="2900" y="0" width="600" height="{H}" fill="url(#cardMotifs)"/>
  <rect x="2900" y="0" width="4" height="{H}" fill="#DCE4F5"/>
  <g transform="translate(250 220) scale(3)">{MARK}{WORD_DARK}</g>
  {txt(250, 1020, 190, NAME, "#070127", 700)}
  {txt(250, 1190, 100, TITLE, "#485781", 500, 4)}
  {contacts(250, 1500, "#485781")}""", MOTIF_TILE)
FILES["04-icon-back.svg"] = card("bPlugins business card 04 — icon field, back", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#cardMotifs)"/>
  <rect x="1000" y="775" width="1500" height="450" rx="225" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="4"/>
  {lockup_at(1750, 1000, 6)}""", MOTIF_TILE)

# 05 gradient
FILES["05-gradient-front.svg"] = card("bPlugins business card 05 — gradient corner, front", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <path d="M2600 0 L3500 0 L3500 650 Z" fill="url(#gDiag)"/>
  {mark_at(3210, 215, 5.5, 1, MARK_MONO)}
  <g transform="translate(250 220) scale(3)">{MARK}{WORD_DARK}</g>
  {txt(250, 1020, 190, NAME, "#070127", 700)}
  {txt(250, 1190, 100, TITLE, "#485781", 500, 4)}
  {contacts(250, 1500, "#485781")}""")
FILES["05-gradient-back.svg"] = card("bPlugins business card 05 — gradient, back", f"""
  <rect width="{W}" height="{H}" fill="url(#gDiag)"/>
  <g transform="translate({1750 - 99.7 * 9:.1f} {900 - 20 * 9:.1f}) scale(9)">{MARK_MONO}{WORD_WHITE}</g>
  {txt(1750, 1550, 90, SITE, "#FFFFFF", 500, 20, "middle", .85)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote business_card/{name} ({len(content)/1024:.0f} KB)")
print("done, all valid XML")
