#!/usr/bin/env python3
"""bPlugins photozone wall — step-and-repeat backdrop, 126in x 102in (10.5ft x 8.5ft)."""
import re

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
OUT = "/Users/hayat/Studio/bplugins-v2/wallpaper/04-photozone-repeat.svg"

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])          # puzzle mark, blue + orange
LOCKUP = "".join(paths)            # full mark + "plugins" wordmark

W, H = 12600, 10200
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"

def lockup(cx, cy):
    # 13in wide at scale 6.5 (200x40 -> 1300x260)
    return f'<g transform="translate({cx - 650} {cy - 130}) scale(6.5)">{LOCKUP}</g>'

def mark(cx, cy):
    # ~3in wide at scale 8 (37x35 -> 300x282)
    return f'<g transform="translate({cx - 150} {cy - 141}) scale(8)">{MARK}</g>'

def hashtag(cx, cy):
    return (f'<text x="{cx}" y="{cy + 66}" text-anchor="middle" font-family="{FONT}" '
            f'font-size="190" font-weight="700" letter-spacing="8" '
            f'fill="#485781">#bplugins</text>')

els = []
PITCH_X, PITCH_Y = 2520, 1130
for i in range(9):
    cy = 620 + i * PITCH_Y
    for k in range(-1, 6):
        a = 990 + k * PITCH_X       # column A
        b = 2250 + k * PITCH_X      # column B (midpoints)
        if i % 2 == 0:
            els.append(lockup(a, cy))
            els.append(mark(b, cy))
        else:
            els.append(mark(a, cy))
            els.append(hashtag(b, cy))

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="126in" height="102in" viewBox="0 0 {W} {H}">
  <title>bPlugins photozone wall — 10.5ft x 8.5ft step-and-repeat</title>
  <defs>
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {"".join(els)}
  <rect x="0" y="0" width="{W}" height="50" fill="url(#gBrand)"/>
  <rect x="0" y="{H - 50}" width="{W}" height="50" fill="url(#gBrand)"/>
</svg>
"""
open(OUT, "w").write(svg)
import xml.dom.minidom
xml.dom.minidom.parse(OUT)
print(f"wrote {OUT} ({len(svg)/1024:.0f} KB), valid XML")
