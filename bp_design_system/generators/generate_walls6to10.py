#!/usr/bin/env python3
"""bPlugins office walls 06-10 — 10.5 x 8.5 ft (126 x 102 in)."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/wallpaper"

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
W, H = 12600, 10200

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <radialGradient id="hzBlue">
      <stop offset="0" stop-color="#146EF5" stop-opacity="0.30"/>
      <stop offset="1" stop-color="#146EF5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hzViolet">
      <stop offset="0" stop-color="#856BFE" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#856BFE" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hzOrange">
      <stop offset="0" stop-color="#FF7A00" stop-opacity="0.24"/>
      <stop offset="1" stop-color="#FF7A00" stop-opacity="0"/>
    </radialGradient>
"""

def mark_at(cx, cy, s, op=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{op}">{which}</g>')

def txt(x, y, size, content, fill, weight=700, ls=0, anchor="start", font=FONT, op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def wall(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="126in" height="102in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n{body}\n</svg>\n')

def star(x, y, r, op):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" opacity="{op}"/>'

FILES = {}

STARS = "\n  ".join(star(x, y, r, op) for x, y, r, op in [
    (1500, 1500, 20, .22), (3500, 3600, 15, .16), (5700, 1200, 20, .2), (8100, 2900, 15, .15),
    (10500, 1800, 20, .2), (11600, 4900, 15, .16), (2400, 6600, 15, .15), (5100, 5400, 12, .12),
    (7300, 900, 15, .18), (9500, 6200, 15, .14), (700, 4400, 15, .14), (11900, 900, 15, .18),
])

FILES["06-gradient-horizon.svg"] = wall("bPlugins wall 06 — gradient horizon, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <ellipse cx="2400" cy="11300" rx="6400" ry="5600" fill="url(#hzBlue)"/>
  <ellipse cx="6300" cy="12000" rx="6900" ry="6000" fill="url(#hzViolet)"/>
  <ellipse cx="10300" cy="11300" rx="6400" ry="5600" fill="url(#hzOrange)"/>
  {STARS}
  {mark_at(6300, 4200, 24, 0.9, MARK_MONO)}""")

FILES["07-think-build-ship.svg"] = wall("bPlugins wall 07 — think build ship, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {txt(1200, 3400, 1500, "THINK.", "#FFFFFF", 700, 20)}
  {txt(1200, 5000, 1500, "BUILD.", "#FFFFFF", 700, 20)}
  {txt(1200, 6600, 1500, "SHIP", "#FFFFFF", 700, 20)}
  {mark_at(5750, 6220, 28)}
  <rect x="1220" y="7300" width="2600" height="110" rx="55" fill="url(#gBrand)"/>
  {txt(1200, 9300, 320, "bplugins.com", "#8FA3D0", 500, 40)}""")

code_lines = [
    (3400, [("while ", "#856BFE"), ("( alive ) ", "#FFFFFF"), ("{", "#FFFFFF")]),
    (4450, [("&#160;&#160;&#160;&#160;think", "#18D4FD"), ("();", "#FFFFFF")]),
    (5500, [("&#160;&#160;&#160;&#160;build", "#18D4FD"), ("();", "#FFFFFF")]),
    (6550, [("&#160;&#160;&#160;&#160;ship", "#FF7A00"), ("();", "#FFFFFF")]),
    (7600, [("}", "#FFFFFF")]),
]
code_svg = "\n  ".join(
    f'<text x="1500" y="{y}" font-family="{MONO}" font-size="700" font-weight="700">'
    + "".join(f'<tspan fill="{c}">{t}</tspan>' for t, c in parts) + "</text>"
    for y, parts in code_lines)
FILES["08-code-wall.svg"] = wall("bPlugins wall 08 — while alive, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#101828"/>
  {txt(1500, 2400, 450, "// bplugins", "#485781", 600, 0, "start", MONO)}
  {code_svg}
  <g transform="translate(1500 8950) scale(10)">{MARK}{WORD_WHITE}</g>""")

FILES["09-big-mark-light.svg"] = wall("bPlugins wall 09 — big mark light, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {mark_at(8200, 3300, 260)}
  <g transform="translate(700 8680) scale(8)">{MARK}{WORD_DARK}</g>
  {txt(700, 9500, 260, "bplugins.com", "#485781", 500, 30, "start", FONT, 0.8)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrand)"/>""")

TINTS = ["#E3EEFE", "#FFF1E3", "#EFEAFE", "#E7F8EE", "#FEEBF1"]
CONFETTI = [
    (900, 1100, 620, 12), (3400, 700, 420, -8), (6200, 1500, 520, 10), (9200, 800, 460, -12),
    (11300, 1700, 560, 8), (1800, 3400, 380, -10), (4700, 3900, 640, 6), (7900, 3300, 420, 14),
    (10600, 4100, 500, -6), (800, 5900, 540, 10), (3300, 6500, 440, -14), (6100, 5900, 380, 8),
    (8900, 6300, 620, -8), (11500, 6600, 400, 12), (2100, 8500, 480, -6), (5000, 8900, 560, 10),
    (7800, 8500, 420, -10), (10400, 8900, 520, 8),
]
confetti = "\n  ".join(
    f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{TINTS[i % 5]}" '
    f'transform="rotate({rot} {x + s / 2} {y + s / 2})"/>'
    for i, (x, y, s, rot) in enumerate(CONFETTI))
FILES["10-tint-confetti-light.svg"] = wall("bPlugins wall 10 — tint confetti, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#FBFCFF"/>
  {confetti}
  {mark_at(11800, 9550, 11)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote wallpaper/{name}")
print("done, all valid XML")
