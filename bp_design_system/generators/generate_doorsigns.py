#!/usr/bin/env python3
"""bPlugins meeting room / door signs — 10 x 4 in plates, one system, five rooms."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/door_sign"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
W, H = 10000, 4000  # 1000 units per inch

def icon_grid(color):
    return (f'<g fill="none" stroke="{color}" stroke-width="90">'
            '<rect x="-620" y="-620" width="540" height="540" rx="140"/>'
            '<rect x="80" y="-620" width="540" height="540" rx="140"/>'
            '<rect x="-620" y="80" width="540" height="540" rx="140"/>'
            '<rect x="80" y="80" width="540" height="540" rx="140"/></g>')

def icon_play(color):
    return (f'<circle r="620" fill="none" stroke="{color}" stroke-width="95"/>'
            f'<path d="M-190 -330 L390 0 L-190 330 Z" fill="{color}"/>')

def icon_cube(color):
    return (f'<g fill="none" stroke="{color}" stroke-width="85" stroke-linejoin="round">'
            '<path d="M0 -700 L610 -350 L610 350 L0 700 L-610 350 L-610 -350 Z"/>'
            '<path d="M-610 -350 L0 0 L610 -350 M0 0 L0 700"/></g>')

def icon_braces(color):
    return (f'<text x="0" y="235" text-anchor="middle" font-family="{MONO}" '
            f'font-size="1350" fill="{color}">{{ }}</text>')

def icon_note(color):
    return (f'<g fill="{color}" transform="scale(4.6)">'
            '<ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>'
            '<rect x="40" y="-120" width="16" height="245" rx="8"/>'
            '<path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/></g>')

ROOMS = [
    ("01-blocks.svg", "Blocks", "MEETING ROOM", "#146EF5", "#EFF4FE", icon_grid),
    ("02-player.svg", "Player", "CALL BOOTH", "#FF7A00", "#FFF3E6", icon_play),
    ("03-cube.svg", "Cube", "FOCUS ROOM", "#856BFE", "#F1EDFE", icon_cube),
    ("04-braces.svg", "Braces", "DEV ROOM", "#0B8E41", "#E9F9EF", icon_braces),
    ("05-note.svg", "Note", "LOUNGE", "#F64C7F", "#FEEFF4", icon_note),
]

for fname, name, sub, accent, tint, icon in ROOMS:
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="10in" height="4in" viewBox="0 0 {W} {H}">
  <title>bPlugins door sign — {name} ({sub.title()}), 10 x 4 in</title>
  <defs>
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <clipPath id="plate"><rect width="{W}" height="{H}" rx="300"/></clipPath>
  </defs>
  <g clip-path="url(#plate)">
    <rect width="{W}" height="{H}" fill="#FFFFFF"/>
    <rect x="600" y="900" width="2200" height="2200" rx="480" fill="{tint}"/>
    <g transform="translate(1700 2000)">{icon(accent)}</g>
    <text x="3400" y="2100" font-family="{FONT}" font-size="720" font-weight="700"
          fill="#070127">{name}</text>
    <text x="3420" y="2700" font-family="{FONT}" font-size="250" font-weight="600"
          letter-spacing="70" fill="#485781">{sub}</text>
    <g transform="translate({W - 900} {H - 850}) scale(8)">{MARK}</g>
    <rect x="0" y="{H - 80}" width="{W}" height="80" fill="url(#gBrand)"/>
  </g>
</svg>
"""
    path = os.path.join(ODIR, fname)
    open(path, "w").write(svg)
    xml.dom.minidom.parse(path)
    print(f"wrote door_sign/{fname}")
print("done, all valid XML")
