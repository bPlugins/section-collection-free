#!/usr/bin/env python3
"""Building Blocks minimal — the desktop-wallpaper composition at wall size, 10.5 x 8.5 ft."""
import re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
OUT = "/Users/hayat/Studio/bplugins-v2/wallpaper/05-building-blocks-minimal.svg"

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
W, H = 12600, 10200

def blk(x, y, s, grad, rot, op):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" '
            f'fill="url(#{grad})" opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

blocks = "\n  ".join([
    blk(900, 900, 640, "gBlue", -8, .5),
    blk(2300, 2200, 380, "gViolet", 12, .4),
    blk(1100, 5600, 500, "gGreen", 8, .45),
    blk(2000, 8400, 420, "gOrange", -10, .4),
    blk(11050, 850, 600, "gOrange", 10, .5),
    blk(10200, 2400, 350, "gBlue", -12, .4),
    blk(11500, 5300, 480, "gViolet", -8, .45),
    blk(10500, 8200, 520, "gGreen", 10, .45),
    blk(6200, 1000, 300, "gGreen", 10, .3),
    blk(7500, 9100, 350, "gOrange", -10, .35),
    blk(4200, 3300, 260, "gBlue", 14, .3),
    blk(8400, 4300, 240, "gViolet", -6, .28),
])

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="126in" height="102in" viewBox="0 0 {W} {H}">
  <title>bPlugins building blocks minimal wall — 10.5ft x 8.5ft</title>
  <defs>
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
  </defs>
  <rect width="{W}" height="{H}" fill="#070127"/>
  {blocks}
  <g transform="translate({11900 - 18.73 * 13:.1f} {9650 - 17.64 * 13:.1f}) scale(13)">{MARK}</g>
</svg>
"""
open(OUT, "w").write(svg)
xml.dom.minidom.parse(OUT)
print("wrote wallpaper/05-building-blocks-minimal.svg — valid XML")
