#!/usr/bin/env python3
"""bPlugins frosted glass decals — 12 x 36 in privacy bands, tileable."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/glass_decal"
PDIR = os.path.join(ODIR, "previews")
os.makedirs(PDIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK_W = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', "".join(paths[:2]))
MARK_MONO_W = "".join(paths[:2]).replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
MARK_B = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#000000"', "".join(paths[:2]))
WORD_W = "".join(paths[2:]).replace("#101828", "#FFFFFF")
MONO = "Menlo, Consolas, monospace"
W, H = 3600, 1200  # 100 units per inch

def mark(cx, cy, s, body):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{body}</g>'

def icon_grid(cx, cy, c):
    return (f'<g transform="translate({cx} {cy})" fill="none" stroke="{c}" stroke-width="26">'
            '<rect x="-160" y="-160" width="140" height="140" rx="36"/>'
            '<rect x="20" y="-160" width="140" height="140" rx="36"/>'
            '<rect x="-160" y="20" width="140" height="140" rx="36"/>'
            '<rect x="20" y="20" width="140" height="140" rx="36"/></g>')

def icon_play(cx, cy, c):
    return (f'<g transform="translate({cx} {cy})"><circle r="160" fill="none" stroke="{c}" '
            f'stroke-width="26"/><path d="M-48 -85 L100 0 L-48 85 Z" fill="{c}"/></g>')

def icon_cube(cx, cy, c):
    return (f'<g transform="translate({cx} {cy})" fill="none" stroke="{c}" stroke-width="24" '
            'stroke-linejoin="round"><path d="M0 -180 L156 -90 L156 90 L0 180 L-156 90 L-156 -90 Z"/>'
            '<path d="M-156 -90 L0 0 L156 -90 M0 0 L0 180"/></g>')

def icon_braces(cx, cy, c):
    return (f'<text x="{cx}" y="{cy + 120}" text-anchor="middle" font-family="{MONO}" '
            f'font-size="360" fill="{c}">{{ }}</text>')

def icon_note(cx, cy, c):
    return (f'<g transform="translate({cx} {cy}) scale(1.35)" fill="{c}">'
            '<ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>'
            '<rect x="40" y="-120" width="16" height="245" rx="8"/>'
            '<path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/></g>')

def icon_row(color, markbody):
    cy = 600
    return "\n  ".join([
        mark(300, cy, 9, markbody),
        icon_grid(900, cy, color), icon_braces(1500, cy - 110, color),
        icon_play(2100, cy, color), icon_cube(2700, cy, color), icon_note(3300, cy - 30, color),
    ])

def svg(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="36in" height="12in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n{body}\n</svg>\n')

FILES = {}

# 01 — solid frost band with icons knocked out
FILES["01-band-knockout.svg"] = (
    f'<defs><mask id="ko"><rect width="{W}" height="{H}" fill="#FFFFFF"/>\n  '
    + icon_row("#000000", MARK_B) + f'\n  </mask></defs>\n'
    f'  <rect width="{W}" height="{H}" fill="#FFFFFF" mask="url(#ko)"/>')

# 02 — frost icons on clear glass
FILES["02-icon-row.svg"] = icon_row("#FFFFFF", MARK_W)

# 03 — step-and-repeat frost lockups, two staggered rows
rows3 = []
for i, cy in enumerate((380, 820)):
    off = 0 if i % 2 == 0 else 900
    for k in range(-1, 3):
        x = off + k * 1800
        rows3.append(f'<g transform="translate({x + 250} {cy - 90}) scale(4.5)">{MARK_MONO_W}{WORD_W}</g>')
        rows3.append(mark(x + 1500, cy, 6.5, MARK_MONO_W))
FILES["03-step-repeat.svg"] = "\n  ".join(rows3)

# 04 — halftone dot fade band
dots = []
radii = [10, 22, 34, 44, 44, 34, 22, 10]
for r_i, r in enumerate(radii):
    cy = 75 + r_i * 150
    for cx in range(75, W, 150):
        dots.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF"/>')
FILES["04-dot-fade.svg"] = "\n  ".join(dots)

# 05 — scattered frost blocks
BLOCKS = [
    (150, 480, 220, -8), (480, 700, 150, 12), (420, 260, 110, -14), (760, 460, 260, 6),
    (1120, 240, 140, 10), (1080, 640, 190, -10), (1420, 460, 240, 14), (1500, 130, 100, -6),
    (1780, 660, 150, 8), (1820, 260, 200, -12), (2140, 480, 260, 10), (2160, 130, 110, 6),
    (2520, 300, 150, -8), (2500, 700, 200, 12), (2840, 480, 240, -14), (2900, 160, 120, 8),
    (3200, 640, 160, -6), (3220, 280, 210, 10), (3480, 480, 130, -12), (860, 130, 90, 14),
    (100, 880, 130, 10), (700, 930, 110, -8), (1350, 900, 130, 6), (2000, 920, 120, -10),
    (2700, 950, 130, 8), (3350, 900, 110, -14),
]
blocks = "\n  ".join(
    f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="#FFFFFF" '
    f'transform="rotate({rot} {x + s / 2} {y + s / 2})"/>' for x, y, s, rot in BLOCKS)
FILES["05-blocks.svg"] = blocks

GLASS_BG = f"""
  <defs>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0" stop-color="#DFE7F2"/><stop offset="0.55" stop-color="#C9D5E6"/>
      <stop offset="1" stop-color="#D8E2F0"/>
    </linearGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="url(#glass)"/>
  <rect x="600" y="-200" width="260" height="1600" fill="#FFFFFF" opacity="0.2"
        transform="rotate(18 730 600)"/>
  <rect x="1000" y="-200" width="100" height="1600" fill="#FFFFFF" opacity="0.16"
        transform="rotate(18 1050 600)"/>"""

for name, body in FILES.items():
    label = name[3:-4].replace("-", " ")
    prod = svg(f"bPlugins frosted glass decal — {label}, 12 x 36 in band (white = frost)",
               f"  {body}")
    prev = svg(f"bPlugins frosted glass decal — {label} (glass preview)",
               GLASS_BG + f'\n  <g opacity="0.72">\n  {body}\n  </g>')
    open(os.path.join(ODIR, name), "w").write(prod)
    open(os.path.join(PDIR, name), "w").write(prev)
    xml.dom.minidom.parse(os.path.join(ODIR, name))
    xml.dom.minidom.parse(os.path.join(PDIR, name))
    print(f"wrote glass_decal/{name}")
print("done, all valid XML")
