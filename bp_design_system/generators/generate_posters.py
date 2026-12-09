#!/usr/bin/env python3
"""bPlugins poster set — A2 (420 x 594 mm), five-piece series."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/poster"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
W, H = 4200, 5940  # 10 units per mm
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
"""

def mark_at(cx, cy, s):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{MARK}</g>'

def lockup_at(x, y, s, word=WORD_DARK):
    return f'<g transform="translate({x} {y}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=700, ls=0, anchor="start", font=FONT):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.95):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def poster(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="420mm" height="594mm" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-think-build-ship.svg"] = poster("bPlugins poster 01 — think build ship, A2", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {txt(500, 2200, 900, "THINK.", "#FFFFFF", 700, 10)}
  {txt(500, 3150, 900, "BUILD.", "#FFFFFF", 700, 10)}
  {txt(500, 4100, 900, "SHIP", "#FFFFFF", 700, 10)}
  {mark_at(3220, 3870, 18)}
  <rect x="510" y="4500" width="1400" height="70" rx="35" fill="url(#gBrand)"/>
  {txt(500, 5480, 200, "bplugins.com", "#8FA3D0", 500, 25)}""")

code_lines = [
    (2050, [("while ", "#856BFE"), ("( alive ) ", "#FFFFFF"), ("{", "#FFFFFF")]),
    (2500, [("&#160;&#160;&#160;&#160;think", "#18D4FD"), ("();", "#FFFFFF")]),
    (2950, [("&#160;&#160;&#160;&#160;build", "#18D4FD"), ("();", "#FFFFFF")]),
    (3400, [("&#160;&#160;&#160;&#160;ship", "#FF7A00"), ("();", "#FFFFFF")]),
    (3850, [("}", "#FFFFFF")]),
]
code_svg = "\n  ".join(
    f'<text x="500" y="{y}" font-family="{MONO}" font-size="300" font-weight="700">'
    + "".join(f'<tspan fill="{c}">{t}</tspan>' for t, c in parts) + "</text>"
    for y, parts in code_lines)
FILES["02-while-alive.svg"] = poster("bPlugins poster 02 — while alive, A2", f"""
  <rect width="{W}" height="{H}" fill="#101828"/>
  {txt(500, 1550, 200, "// bplugins", "#485781", 600, 0, "start", MONO)}
  {code_svg}
  {lockup_at(500, 5250, 5, WORD_WHITE)}""")

FILES["03-building-blocks.svg"] = poster("bPlugins poster 03 — building blocks, A2", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {blk(3100, 900, 340, "url(#gBlue)", -8)}
  {blk(3550, 1650, 240, "url(#gOrange)", 12)}
  {blk(600, 3600, 280, "url(#gViolet)", 10)}
  {blk(2900, 3800, 380, "url(#gGreen)", -10)}
  {blk(3500, 4400, 240, "url(#gBlue)", 8)}
  {blk(1500, 4200, 200, "url(#gOrange)", -12)}
  {txt(450, 1900, 520, "Building", "#070127")}
  {txt(450, 2500, 520, "blocks for", "#070127")}
  {txt(450, 3100, 520, "the web.", "url(#gBrand)")}
  {lockup_at(450, 5250, 5)}
  {txt(W - 450, 5400, 170, "bplugins.com", "#485781", 500, 20, "end")}""")

FILES["04-every-piece.svg"] = poster("bPlugins poster 04 — every piece matters, A2", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {mark_at(CX, 2500, 75)}
  {txt(CX, 4550, 260, "Every piece matters.", "#070127", 600, 4, "middle")}
  {lockup_at(CX - 99.7 * 5, 5220, 5)}""")

TILE_ICONS = [
    ("mark", None, None),
    ("grid", "#146EF5", None),
    ("play", "#FF7A00", None),
    ("cube", "#856BFE", None),
    ("braces", "#0B8E41", None),
    ("note", "#F64C7F", None),
]
def tile_icon(kind, color, cx, cy):
    if kind == "mark":
        return mark_at(cx, cy, 20)
    if kind == "grid":
        return (f'<g transform="translate({cx} {cy})" fill="none" stroke="{color}" stroke-width="60">'
                '<rect x="-340" y="-340" width="300" height="300" rx="80"/>'
                '<rect x="40" y="-340" width="300" height="300" rx="80"/>'
                '<rect x="-340" y="40" width="300" height="300" rx="80"/>'
                '<rect x="40" y="40" width="300" height="300" rx="80"/></g>')
    if kind == "play":
        return (f'<g transform="translate({cx} {cy})"><circle r="350" fill="none" stroke="{color}" '
                f'stroke-width="60"/><path d="M-105 -185 L215 0 L-105 185 Z" fill="{color}"/></g>')
    if kind == "cube":
        return (f'<g transform="translate({cx} {cy})" fill="none" stroke="{color}" stroke-width="55" '
                'stroke-linejoin="round"><path d="M0 -400 L346 -200 L346 200 L0 400 L-346 200 L-346 -200 Z"/>'
                '<path d="M-346 -200 L0 0 L346 -200 M0 0 L0 400"/></g>')
    if kind == "braces":
        return txt(cx, cy + 260, 800, "{ }", color, 400, 0, "middle", MONO)
    if kind == "note":
        return (f'<g transform="translate({cx} {cy}) scale(3)" fill="{color}">'
                '<ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>'
                '<rect x="40" y="-120" width="16" height="245" rx="8"/>'
                '<path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/></g>')

tiles = []
for i, (kind, color, _) in enumerate(TILE_ICONS):
    col, row = i % 2, i // 2
    x, y = 500 + col * 1700, 650 + row * 1700
    tiles.append(f'<rect x="{x}" y="{y}" width="1500" height="1500" rx="220" fill="#FFFFFF" '
                 f'stroke="#DCE4F5" stroke-width="8"/>')
    tiles.append(tile_icon(kind, color, x + 750, y + 750))
FILES["05-icon-grid.svg"] = poster("bPlugins poster 05 — icon grid, A2", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  {"".join(tiles)}
  {txt(CX, 5760, 170, "bplugins &#8212; building blocks for the web", "#485781", 500, 15, "middle")}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote poster/{name}")
print("done, all valid XML")
