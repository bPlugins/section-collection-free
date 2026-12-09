#!/usr/bin/env python3
"""bPlugins roll-up banners — 33 x 80 in retractable, five variants."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/rollup_banner"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 3300, 8000  # 100 units per inch
CX = W / 2

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#18D4FD"/><stop offset="1" stop-color="#0040E3"/>
    </linearGradient>
    <linearGradient id="gOrange" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFB460"/><stop offset="1" stop-color="#E47B00"/>
    </linearGradient>
    <linearGradient id="gViolet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#A997F7"/><stop offset="1" stop-color="#856BFE"/>
    </linearGradient>
    <linearGradient id="gGreen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#34E074"/><stop offset="1" stop-color="#0B8E41"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop offset="0" stop-color="#146EF5" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#146EF5" stop-opacity="0"/>
    </radialGradient>
"""

def mark_at(cx, cy, s, op=1):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{op}">{MARK}</g>')

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=700, ls=0, anchor="middle", op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.9):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def banner(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="33in" height="80in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n'
            f'{body}\n  <rect x="0" y="{H - 100}" width="{W}" height="100" fill="url(#gBrand)"/>\n</svg>\n')

FILES = {}

FILES["01-building-blocks.svg"] = banner("bPlugins roll-up 01 — building blocks, 33 x 80 in", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="{CX}" cy="2400" r="2600" fill="url(#glow)"/>
  {blk(300, 3900, 340, "url(#gOrange)", 12)}
  {blk(2700, 4100, 260, "url(#gViolet)", -10)}
  {blk(500, 5000, 220, "url(#gBlue)", 8)}
  {blk(2500, 5300, 300, "url(#gGreen)", -8)}
  {blk(1500, 4700, 180, "url(#gOrange)", 14, 0.7)}
  {blk(2900, 700, 220, "url(#gBlue)", 10)}
  {blk(250, 900, 180, "url(#gViolet)", -12)}
  {lockup_at(CX, 950, 9, WORD_WHITE)}
  {txt(CX, 2050, 400, "Building", "#FFFFFF")}
  {txt(CX, 2500, 400, "blocks for", "#FFFFFF")}
  {txt(CX, 2950, 400, "the web.", "url(#gBrand)")}
  {txt(CX, 3450, 130, "Players, galleries, forms and 3D &#8212;", "#C7D2F0", 500)}
  {txt(CX, 3650, 130, "powerful WordPress blocks, crafted with care.", "#C7D2F0", 500)}
  {txt(CX, 6350, 180, "#bplugins", "#8FA3D0", 600, 30)}
  {txt(CX, 6750, 260, "bplugins.com", "#FFFFFF", 700, 10)}""")

FILES["02-think-build-ship.svg"] = banner("bPlugins roll-up 02 — think build ship, 33 x 80 in", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {lockup_at(CX, 750, 6, WORD_WHITE)}
  {txt(400, 2500, 700, "THINK.", "#FFFFFF", 700, 10, "start")}
  {txt(400, 3300, 700, "BUILD.", "#FFFFFF", 700, 10, "start")}
  {txt(400, 4100, 700, "SHIP", "#FFFFFF", 700, 10, "start")}
  {mark_at(2500, 3930, 14)}
  <rect x="410" y="4450" width="1300" height="70" rx="35" fill="url(#gBrand)"/>
  {txt(400, 6350, 180, "#bplugins", "#8FA3D0", 600, 30, "start")}
  {txt(400, 6750, 260, "bplugins.com", "#FFFFFF", 700, 10, "start")}""")

FILES["03-big-mark.svg"] = banner("bPlugins roll-up 03 — big mark, 33 x 80 in", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {mark_at(1650, 900, 130)}
  {txt(CX, 4400, 280, "Powerful plugins", "#070127")}
  {txt(CX, 4750, 280, "for WordPress.", "#070127")}
  {lockup_at(CX, 5700, 6)}
  {txt(CX, 6600, 200, "bplugins.com", "#485781", 600, 15)}""")

FILES["04-icon-field.svg"] = banner("bPlugins roll-up 04 — icon field, 33 x 80 in", f"""
  <defs>
    <pattern id="ruMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(1.2)">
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
    </pattern>
  </defs>
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#ruMotifs)"/>
  <rect x="{CX - 1300}" y="1850" width="2600" height="850" rx="425" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="8"/>
  {lockup_at(CX, 2275, 10.5)}
  <rect x="{CX - 850}" y="3100" width="1700" height="450" rx="225" fill="#070127"/>
  {txt(CX, 3390, 190, "bplugins.com", "#FFFFFF", 600, 15)}""")

def feature_row(y, chip_grad, icon, label):
    return (f'<rect x="450" y="{y}" width="500" height="500" rx="120" fill="#100A38"/>'
            f'<g transform="translate(700 {y + 250})">{icon}</g>'
            + txt(1100, y + 320, 165, label, "#FFFFFF", 600, 2, "start"))

ICON_PLAY = ('<circle r="140" fill="none" stroke="#FF7A00" stroke-width="24"/>'
             '<path d="M-40 -72 L88 0 L-40 72 Z" fill="#FF7A00"/>')
ICON_GRID = ('<g fill="none" stroke="#18D4FD" stroke-width="24">'
             '<rect x="-140" y="-140" width="120" height="120" rx="32"/>'
             '<rect x="20" y="-140" width="120" height="120" rx="32"/>'
             '<rect x="-140" y="20" width="120" height="120" rx="32"/>'
             '<rect x="20" y="20" width="120" height="120" rx="32"/></g>')
ICON_SLIDERS = ('<g stroke="#A997F7" stroke-width="24" stroke-linecap="round">'
                '<path d="M-140 -80 L140 -80 M-140 0 L140 0 M-140 80 L140 80"/></g>'
                '<circle cx="60" cy="-80" r="34" fill="#A997F7"/>'
                '<circle cx="-50" cy="0" r="34" fill="#A997F7"/>'
                '<circle cx="90" cy="80" r="34" fill="#A997F7"/>')

FILES["05-what-we-build.svg"] = banner("bPlugins roll-up 05 — what we build, 33 x 80 in", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="{CX}" cy="2000" r="2400" fill="url(#glow)"/>
  {lockup_at(CX, 850, 8, WORD_WHITE)}
  {txt(CX, 2050, 340, "What we build", "#FFFFFF")}
  <rect x="{CX - 350}" y="2350" width="700" height="50" rx="25" fill="url(#gBrand)"/>
  {feature_row(3000, "", ICON_PLAY, "Audio &amp; video players")}
  {feature_row(3900, "", ICON_GRID, "Galleries &amp; sliders")}
  {feature_row(4800, "", ICON_SLIDERS, "Custom plugin builds")}
  {txt(CX, 6350, 180, "#bplugins", "#8FA3D0", 600, 30)}
  {txt(CX, 6750, 260, "bplugins.com", "#FFFFFF", 700, 10)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote rollup_banner/{name}")
print("done, all valid XML")
