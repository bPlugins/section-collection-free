#!/usr/bin/env python3
"""Generate bPlugins office wallpapers — 126in x 102in (10.5ft x 8.5ft), pure vector SVG."""
import os, re

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
OUT_DIR = "/Users/hayat/Studio/bplugins-v2/wallpaper"
os.makedirs(OUT_DIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11, f"expected 11 logo paths, got {len(paths)}"
MARK = "\n    ".join(paths[:2])                       # blue b + orange piece
WORD_DARK = "\n    ".join(paths[2:])                  # "plugins" in #101828
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")  # for dark walls

W, H = 12600, 10200  # 100 units = 1 inch

HEAD = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="126in" height="102in" '
    f'viewBox="0 0 {W} {H}">\n'
)

def logo(x, y, s, word):
    return f'<g transform="translate({x} {y}) scale({s})">\n    {MARK}\n    {word}\n  </g>'

def mark_only(x, y, s, opacity):
    return f'<g transform="translate({x} {y}) scale({s})" opacity="{opacity}">\n    {MARK}\n  </g>'

def block(x, y, s, fill, op, rot, stroke=False):
    r = round(s * 0.24)
    cx, cy = x + s / 2, y + s / 2
    if stroke:
        sw = max(12, round(s * 0.05))
        return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{r}" fill="none" '
                f'stroke="{fill}" stroke-width="{sw}" opacity="{op}" '
                f'transform="rotate({rot} {cx} {cy})"/>')
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{r}" fill="{fill}" '
            f'opacity="{op}" transform="rotate({rot} {cx} {cy})"/>')

def plus(x, y, s, color, op):
    return (f'<path d="M{x} {y - s} V{y + s} M{x - s} {y} H{x + s}" stroke="{color}" '
            f'stroke-width="{round(s * 0.3)}" stroke-linecap="round" opacity="{op}" fill="none"/>')

GRADS = """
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
    <linearGradient id="gPink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FC8CAD"/><stop offset="1" stop-color="#F64C7F"/>
    </linearGradient>
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
"""

FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"

# ---------------------------------------------------------------- 01 hero light
blocks1 = "\n  ".join([
    block(1000, 1400, 360, "url(#gBlue)", .85, -10),
    block(2100, 900, 240, "url(#gOrange)", .8, 12),
    block(700, 3400, 200, "url(#gViolet)", .6, -6),
    block(11350, 3000, 300, "url(#gOrange)", .8, 10),
    block(11800, 7200, 380, "url(#gBlue)", .85, -8),
    block(10700, 8600, 240, "url(#gGreen)", .7, 14),
    block(1500, 8300, 300, "url(#gViolet)", .7, 8),
    block(2400, 9200, 200, "url(#gOrange)", .6, -12),
])
pluses1 = "\n  ".join([
    plus(3300, 1800, 70, "#485781", .3), plus(9500, 900, 60, "#485781", .3),
    plus(1200, 6300, 60, "#146EF5", .3), plus(11300, 5400, 70, "#485781", .3),
    plus(3600, 8800, 60, "#FF7A00", .35), plus(9000, 9400, 70, "#485781", .3),
])
svg1 = HEAD + f"""  <title>bPlugins hero wall — 10.5ft x 8.5ft</title>
  <defs>
    <radialGradient id="glowB">
      <stop offset="0" stop-color="#146EF5" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#146EF5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowO">
      <stop offset="0" stop-color="#FF7A00" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#FF7A00" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="170" height="170" patternUnits="userSpaceOnUse">
      <circle cx="85" cy="85" r="7" fill="#146EF5" opacity="0.07"/>
    </pattern>{GRADS}  </defs>
  <rect width="{W}" height="{H}" fill="#FBFCFF"/>
  <rect width="{W}" height="{H}" fill="url(#dots)"/>
  <circle cx="1300" cy="1000" r="4300" fill="url(#glowB)"/>
  <circle cx="11500" cy="9300" r="4700" fill="url(#glowO)"/>
  {mark_only(9350, -500, 88, 0.05)}
  <rect x="-500" y="6900" width="2200" height="2200" rx="380" fill="none" stroke="#146EF5"
        stroke-width="36" opacity="0.15" transform="rotate(-12 600 8000)"/>
  <rect x="10950" y="450" width="1900" height="1900" rx="330" fill="none" stroke="#FF7A00"
        stroke-width="36" opacity="0.15" transform="rotate(15 11900 1400)"/>
  {blocks1}
  {pluses1}
  {logo(2510, 3640, 38, WORD_DARK)}
  <rect x="5850" y="5480" width="900" height="26" rx="13" fill="url(#gBrand)"/>
  <text x="6300" y="6150" text-anchor="middle" font-family="{FONT}" font-size="290"
        font-weight="600" letter-spacing="55" fill="#485781">CRAFTING POWERFUL PLUGINS FOR WORDPRESS</text>
  <text x="12150" y="9950" text-anchor="end" font-family="{FONT}" font-size="160"
        font-weight="500" letter-spacing="20" fill="#485781" opacity="0.45">bplugins.com</text>
</svg>
"""

# ---------------------------------------------------------------- 02 blocks dark
blocks2 = "\n  ".join([
    # bottom-left ascending cluster
    block(500, 8700, 950, "url(#gBlue)", .95, -8),
    block(1650, 7900, 640, "url(#gOrange)", .9, 10),
    block(900, 7000, 420, "url(#gViolet)", .55, -14),
    block(2500, 8900, 500, "url(#gGreen)", .8, 6),
    block(2100, 6800, 300, "url(#gPink)", .5, 18),
    block(350, 5900, 260, "url(#gBlue)", .35, -10),
    block(3300, 7800, 340, "#FFFFFF", .14, 12, stroke=True),
    block(2900, 5900, 210, "url(#gOrange)", .45, -6),
    # top-right descending cluster
    block(11100, 700, 880, "url(#gViolet)", .95, 12),
    block(10200, 1700, 560, "url(#gBlue)", .85, -9),
    block(11500, 2600, 430, "url(#gOrange)", .7, 7),
    block(9600, 600, 330, "url(#gGreen)", .5, -15),
    block(10600, 3400, 260, "url(#gPink)", .45, 10),
    block(9200, 2400, 300, "#FFFFFF", .14, -8, stroke=True),
    block(11900, 4200, 210, "url(#gBlue)", .4, 14),
    # sprinkles
    block(1500, 1500, 380, "url(#gOrange)", .5, -10),
    block(700, 2900, 240, "url(#gGreen)", .4, 8),
    block(2600, 2000, 180, "url(#gBlue)", .45, 15),
    block(11800, 6800, 420, "url(#gGreen)", .6, -12),
    block(10800, 7900, 620, "url(#gBlue)", .8, 8),
    block(9900, 9000, 380, "url(#gOrange)", .65, -7),
    block(11300, 9300, 260, "url(#gViolet)", .5, 12),
    block(4200, 1100, 240, "url(#gViolet)", .4, -12),
    block(8300, 1300, 200, "url(#gPink)", .4, 9),
    block(6200, 700, 280, "#FFFFFF", .12, 6, stroke=True),
])
stars = "\n  ".join(
    f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" opacity="{op}"/>'
    for x, y, r, op in [
        (1200, 1100, 14, .3), (2600, 600, 10, .25), (4700, 1500, 12, .2),
        (5800, 300, 16, .3), (7600, 900, 10, .25), (8900, 2100, 14, .2),
        (10100, 4600, 10, .2), (3400, 3100, 10, .18), (1700, 4400, 12, .2),
        (5300, 7600, 10, .18), (7200, 8700, 14, .25), (4300, 9300, 10, .2),
        (8600, 7600, 10, .18), (11600, 5800, 12, .22), (600, 4900, 10, .2),
        (6800, 2600, 10, .15),
    ])
svg2 = HEAD + f"""  <title>bPlugins building-blocks feature wall — 10.5ft x 8.5ft</title>
  <defs>
    <radialGradient id="glowC">
      <stop offset="0" stop-color="#146EF5" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#146EF5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowV">
      <stop offset="0" stop-color="#856BFE" stop-opacity="0.15"/>
      <stop offset="1" stop-color="#856BFE" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowR">
      <stop offset="0" stop-color="#FF7A00" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#FF7A00" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="600" height="600" patternUnits="userSpaceOnUse">
      <path d="M600 0H0V600" fill="none" stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="3"/>
    </pattern>
    <linearGradient id="gBand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#18D4FD"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>{GRADS}  </defs>
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="6300" cy="4400" r="5000" fill="url(#glowC)"/>
  <circle cx="11000" cy="1200" r="3200" fill="url(#glowV)"/>
  <circle cx="1200" cy="8800" r="3200" fill="url(#glowR)"/>
  <rect width="{W}" height="{H}" fill="url(#grid)"/>
  {stars}
  {blocks2}
  {logo(2810, 3900, 35, WORD_WHITE)}
  <rect x="5850" y="5620" width="900" height="26" rx="13" fill="url(#gBrand)"/>
  <text x="6300" y="6300" text-anchor="middle" font-family="{FONT}" font-size="300"
        font-weight="600" letter-spacing="80" fill="#C7D2F0">BUILDING BLOCKS FOR THE WEB</text>
  <text x="12150" y="9900" text-anchor="end" font-family="{FONT}" font-size="160"
        font-weight="500" letter-spacing="20" fill="#8FA3D0" opacity="0.6">bplugins.com</text>
  <rect x="0" y="10120" width="{W}" height="80" fill="url(#gBand)"/>
</svg>
"""

# ---------------------------------------------------------------- 03 icon pattern
TILE = """
    <pattern id="motifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5)">
      <g transform="translate(160 140) rotate(-6) scale(8)" opacity="0.12">
        %MARK%
      </g>
      <g transform="translate(1250 300) rotate(8 145 145)" stroke="#146EF5" stroke-width="16"
         fill="none" opacity="0.15">
        <rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>
        <rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/>
      </g>
      <text x="640" y="1250" font-family="Menlo, Consolas, monospace" font-size="320"
            fill="#485781" opacity="0.13" transform="rotate(-6 640 1250)">{ }</text>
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
      <circle cx="1050" cy="680" r="12" fill="#146EF5" opacity="0.15"/>
      <circle cx="180" cy="1170" r="12" fill="#FF7A00" opacity="0.15"/>
      <circle cx="1980" cy="1950" r="12" fill="#146EF5" opacity="0.15"/>
      <path d="M950 1800 V1900 M900 1850 H1000" stroke="#485781" stroke-width="18"
            stroke-linecap="round" opacity="0.14" fill="none"/>
    </pattern>
""".replace("%MARK%", MARK)

svg3 = HEAD + f"""  <title>bPlugins icon pattern wall — 10.5ft x 8.5ft</title>
  <defs>{TILE}  </defs>
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#motifs)"/>
</svg>
"""

FILES = {
    "01-hero-light.svg": svg1,
    "02-building-blocks-dark.svg": svg2,
    "03-icon-pattern-light.svg": svg3,
}
for name, content in FILES.items():
    with open(os.path.join(OUT_DIR, name), "w") as f:
        f.write(content)
    print(f"wrote {name} ({len(content)/1024:.0f} KB)")

# validate XML
import xml.dom.minidom
for name in FILES:
    xml.dom.minidom.parse(os.path.join(OUT_DIR, name))
print("all files are valid XML")
