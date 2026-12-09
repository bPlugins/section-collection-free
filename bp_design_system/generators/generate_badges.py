#!/usr/bin/env python3
"""bPlugins ID badges (CR80 portrait) + lanyard straps."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/id_badge"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 2125, 3375  # 1000 units per inch
CX = W / 2

NAME, ROLE, IDLINE = "Abu Hayat Polash", "WordPress Developer", "ID 0042 · DHAKA HQ"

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

def mark_at(cx, cy, s, which=MARK):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{which}</g>'

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle", op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def avatar(cy, ring="#FFFFFF", face="#EFF4FE", init="#146EF5"):
    return (f'<circle cx="{CX}" cy="{cy}" r="300" fill="{face}" stroke="{ring}" stroke-width="36"/>'
            + txt(CX, cy + 90, 250, "AH", init, 700))

def person(y_name, color_name, color_role, color_id):
    return (txt(CX, y_name, 190, NAME, color_name, 700)
            + txt(CX, y_name + 170, 108, ROLE, color_role, 500, 2)
            + txt(CX, y_name + 380, 90, IDLINE, color_id, 500, 6))

def badge(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="2.125in" height="3.375in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}\n'
            f'    <clipPath id="card"><rect width="{W}" height="{H}" rx="120"/></clipPath>\n'
            f'  </defs>\n  <g clip-path="url(#card)">\n{body}\n  </g>\n</svg>\n')

MOTIF_TILE = f"""
    <pattern id="bMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.5)">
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
    </pattern>
"""

FILES = {}

FILES["01-classic.svg"] = badge("bPlugins ID badge 01 — classic, CR80", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <rect width="{W}" height="880" fill="#070127"/>
  {lockup_at(CX, 400, 6, WORD_WHITE)}
  {avatar(880)}
  {person(1500, "#070127", "#485781", "#8FA3D0")}
  {txt(CX, 3080, 95, "#bplugins", "#485781", 600, 8)}
  <rect x="0" y="3305" width="{W}" height="70" fill="url(#gBrand)"/>""")

FILES["02-navy.svg"] = badge("bPlugins ID badge 02 — navy, CR80", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <rect x="130" y="180" width="150" height="150" rx="36" fill="url(#gDiag)" opacity="0.9"
        transform="rotate(-10 205 255)"/>
  <rect x="1840" y="240" width="120" height="120" rx="30" fill="url(#gBrandV)" opacity="0.8"
        transform="rotate(12 1900 300)"/>
  {lockup_at(CX, 420, 6, WORD_WHITE)}
  {avatar(1000, "#146EF5", "#100A38", "#FFFFFF")}
  {person(1620, "#FFFFFF", "#8FA3D0", "#485781")}
  {txt(CX, 3080, 95, "#bplugins", "#8FA3D0", 600, 8)}
  <rect x="0" y="3305" width="{W}" height="70" fill="url(#gBrand)"/>""")

FILES["03-navy-band.svg"] = badge("bPlugins ID badge 03 — navy band, CR80", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <rect width="430" height="{H}" fill="#070127"/>
  <rect x="430" width="26" height="{H}" fill="url(#gBrandV)"/>
  {mark_at(215, 330, 8)}
  <g transform="translate({(W + 456) / 2 - 99.7 * 4.4:.1f} {330 - 20 * 4.4:.1f}) scale(4.4)">{MARK}{WORD_DARK}</g>
  <circle cx="{(W + 456) / 2:.0f}" cy="1000" r="280" fill="#EFF4FE" stroke="#DCE4F5" stroke-width="10"/>
  {txt((W + 456) / 2, 1090, 230, "AH", "#146EF5", 700)}
  {txt((W + 456) / 2, 1560, 175, NAME, "#070127", 700)}
  {txt((W + 456) / 2, 1720, 100, ROLE, "#485781", 500, 2)}
  {txt((W + 456) / 2, 1930, 85, IDLINE, "#8FA3D0", 500, 6)}
  {txt((W + 456) / 2, 3140, 90, "#bplugins", "#485781", 600, 8)}""")

FILES["04-icon-field.svg"] = badge("bPlugins ID badge 04 — icon field, CR80", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {lockup_at(CX, 350, 5.4)}
  {avatar(1010, "#DCE4F5", "#EFF4FE", "#146EF5")}
  {person(1630, "#070127", "#485781", "#8FA3D0")}
  <rect x="0" y="2620" width="{W}" height="755" fill="#F6F9FF"/>
  <rect x="0" y="2620" width="{W}" height="755" fill="url(#bMotifs)"/>
  <rect x="0" y="2620" width="{W}" height="8" fill="#DCE4F5"/>
  <rect x="0" y="3305" width="{W}" height="70" fill="url(#gBrand)"/>""", MOTIF_TILE)

FILES["05-gradient.svg"] = badge("bPlugins ID badge 05 — gradient, CR80", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <rect width="{W}" height="880" fill="url(#gDiag)"/>
  {mark_at(CX, 340, 7.5, MARK_MONO)}
  {avatar(880, "#FFFFFF", "#EFF4FE", "#146EF5")}
  {person(1500, "#070127", "#485781", "#8FA3D0")}
  {txt(CX, 3080, 95, "bplugins.com", "#485781", 600, 8)}
  <rect x="0" y="3305" width="{W}" height="70" fill="url(#gBrand)"/>""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote id_badge/{name}")

# ------------------------------------------------- lanyard straps, 36 x 0.75 in
LW, LH = 36000, 750

def lanyard(title, bg, lockup_word, hash_fill, extra=""):
    units = []
    for k in range(6):
        x = k * 6000
        units.append(f'<g transform="translate({x + 300} 195) scale(9)">{MARK}{lockup_word}</g>')
        units.append(txt(x + 3300, 470, 280, "#bplugins", hash_fill, 700, 10))
        units.append(f'<g transform="translate({x + 4600} {375 - 17.64 * 9:.1f}) scale(9)">{MARK}</g>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="36in" height="0.75in" '
            f'viewBox="0 0 {LW} {LH}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n'
            f'  <rect width="{LW}" height="{LH}" fill="{bg}"/>\n{extra}\n'
            + "\n".join(units) + "\n</svg>\n")

open(os.path.join(ODIR, "lanyard-navy.svg"), "w").write(
    lanyard("bPlugins lanyard — navy, 36 x 0.75 in strap", "#070127", WORD_WHITE, "#8FA3D0"))
open(os.path.join(ODIR, "lanyard-white.svg"), "w").write(
    lanyard("bPlugins lanyard — white, 36 x 0.75 in strap", "#FFFFFF", WORD_DARK, "#485781",
            f'<rect width="{LW}" height="40" fill="url(#gBrand)"/>'
            f'<rect y="{LH - 40}" width="{LW}" height="40" fill="url(#gBrand)"/>'))
xml.dom.minidom.parse(os.path.join(ODIR, "lanyard-navy.svg"))
xml.dom.minidom.parse(os.path.join(ODIR, "lanyard-white.svg"))
print("wrote id_badge/lanyard-navy.svg + lanyard-white.svg — all valid XML")
