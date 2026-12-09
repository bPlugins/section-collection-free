#!/usr/bin/env python3
"""bPlugins desktop wallpapers — 2560x1440, calm all-day designs."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/wallpaper_desktop"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
MARK_WHITE = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', MARK)
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
MONO = "Menlo, Consolas, monospace"
W, H = 2560, 1440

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
    <radialGradient id="hzBlue">
      <stop offset="0" stop-color="#146EF5" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#146EF5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hzViolet">
      <stop offset="0" stop-color="#856BFE" stop-opacity="0.26"/>
      <stop offset="1" stop-color="#856BFE" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hzOrange">
      <stop offset="0" stop-color="#FF7A00" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#FF7A00" stop-opacity="0"/>
    </radialGradient>
"""

def mark_at(cx, cy, s, op=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{op}">{which}</g>')

def blk(x, y, s, grad, rot, op):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def star(x, y, r, op):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" opacity="{op}"/>'

def wp(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n{body}\n</svg>\n')

FILES = {}

STARS = "\n  ".join(star(x, y, r, op) for x, y, r, op in [
    (300, 220, 4, .22), (720, 520, 3, .16), (1160, 180, 4, .2), (1650, 420, 3, .15),
    (2130, 260, 4, .2), (2360, 700, 3, .16), (480, 950, 3, .15), (1030, 1240, 4, .18),
    (1780, 1090, 3, .15), (2240, 1280, 4, .18), (150, 640, 3, .14), (1450, 780, 2.5, .12),
])

FILES["01-minimal-mark.svg"] = wp("bPlugins desktop wallpaper 01 — minimal mark, 2560x1440", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {STARS}
  {mark_at(1280, 660, 7, 0.92, MARK_MONO)}""")

FILES["02-building-blocks.svg"] = wp("bPlugins desktop wallpaper 02 — building blocks, 2560x1440", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {blk(170, 190, 130, "url(#gBlue)", -8, .5)}
  {blk(450, 420, 76, "url(#gViolet)", 12, .4)}
  {blk(220, 1130, 100, "url(#gGreen)", 8, .45)}
  {blk(2260, 170, 120, "url(#gOrange)", 10, .5)}
  {blk(2050, 450, 70, "url(#gBlue)", -12, .4)}
  {blk(2330, 1080, 96, "url(#gViolet)", -8, .45)}
  {blk(1250, 220, 60, "url(#gGreen)", 10, .3)}
  {blk(1500, 1240, 70, "url(#gOrange)", -10, .35)}
  {mark_at(2450, 1350, 2.6)}""")

FILES["03-gradient-horizon.svg"] = wp("bPlugins desktop wallpaper 03 — gradient horizon, 2560x1440", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <ellipse cx="480" cy="1600" rx="1300" ry="800" fill="url(#hzBlue)"/>
  <ellipse cx="1280" cy="1700" rx="1400" ry="850" fill="url(#hzViolet)"/>
  <ellipse cx="2100" cy="1600" rx="1300" ry="800" fill="url(#hzOrange)"/>
  {STARS}
  {mark_at(1280, 620, 4.5, 0.85, MARK_MONO)}""")

FILES["04-light.svg"] = wp("bPlugins desktop wallpaper 04 — light, 2560x1440", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <circle cx="180" cy="140" r="480" fill="#E9F0FD"/>
  <circle cx="2450" cy="1350" r="420" fill="#FFF3E8"/>
  {mark_at(2280, 1350, 42, 0.05)}
  {mark_at(1280, 660, 6.5, 0.9)}""")

LB, RB = "{", "}"
FILES["05-code-dark.svg"] = wp("bPlugins desktop wallpaper 05 — code dark, 2560x1440", f"""
  <rect width="{W}" height="{H}" fill="#101828"/>
  <text x="2050" y="940" text-anchor="middle" font-family="{MONO}" font-size="560"
        fill="#FFFFFF" opacity="0.05">{LB} {RB}</text>
  {mark_at(2050, 745, 3.4, 0.6)}
  <text x="2500" y="1390" text-anchor="end" font-family="{MONO}" font-size="26"
        font-weight="600" fill="#485781">// think. build. ship.</text>""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote wallpaper_desktop/{name}")
print("done, all valid XML")
