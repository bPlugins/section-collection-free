#!/usr/bin/env python3
"""bPlugins caps — 4 x 2.5 in front-panel embroidery artwork + cap mockups."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/cap"
MKDIR = os.path.join(ODIR, "mockups")
os.makedirs(MKDIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_WHITE = "".join(paths[2:]).replace("#101828", "#FFFFFF")
MARK_WO = MARK.replace("#146EF5", "#FFFFFF")
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
W, H = 400, 250  # 100 units per inch

def mark_at(cx, cy, s, which=MARK):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{which}</g>'

def art_svg(title, cap_color, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="4in" height="2.5in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <!-- cap color preview: delete this layer before production -->\n'
            f'  <g id="cap-preview"><rect width="{W}" height="{H}" fill="{cap_color}"/></g>\n'
            f'{body}\n</svg>\n')

# (name, cap color, seam color, brim color, artwork)
VARIANTS = [
    ("01-mark", "#070127", "#1B1450", "#05011c",
     mark_at(200, 125, 5.5)),
    ("02-lockup", "#070127", "#1B1450", "#05011c",
     f'<g transform="translate({200 - 99.7 * 1.8:.1f} {125 - 20 * 1.8:.1f}) scale(1.8)">{MARK}{WORD_WHITE}</g>'),
    ("03-mark-white", "#146EF5", "#0f56c4", "#0c4ab8",
     mark_at(200, 125, 5.5, MARK_WO)),
    ("04-hashtag", "#FDFDFE", "#C9D2E4", "#E9EDF4",
     f'<text x="200" y="147" text-anchor="middle" font-family="{FONT}" font-size="62" '
     f'font-weight="700" letter-spacing="1" fill="#070127">#bplugins</text>'),
    ("05-braces", "#17181C", "#31343C", "#101114",
     f'<text x="105" y="160" text-anchor="middle" font-family="{MONO}" font-size="110" '
     f'fill="#FFFFFF">{{</text>'
     + mark_at(200, 122, 3.2)
     + f'<text x="295" y="160" text-anchor="middle" font-family="{MONO}" font-size="110" '
     f'fill="#FFFFFF">}}</text>'),
]

for name, cap, seam, brim, art in VARIANTS:
    svg = art_svg(f"bPlugins cap {name[:2]} — front panel artwork, 4 x 2.5 in", cap, art)
    path = os.path.join(ODIR, f"{name}.svg")
    open(path, "w").write(svg)
    xml.dom.minidom.parse(path)
    print(f"wrote cap/{name}.svg")

# ------------------------------------------------------------------ mockups
for name, cap, seam, brim, art in VARIANTS:
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <title>bPlugins cap mockup — {name}</title>
  <rect width="1200" height="1200" fill="#EEF2F8"/>
  <g transform="translate(100 250)">
    <ellipse cx="500" cy="640" rx="330" ry="28" fill="#000000" opacity="0.1"/>
    <path d="M250 500 C 250 150 750 150 750 500 Z" fill="{cap}" stroke="{seam}" stroke-width="10"/>
    <path d="M500 245 L500 500 M380 280 L358 500 M620 280 L642 500" fill="none"
          stroke="{seam}" stroke-width="8"/>
    <circle cx="500" cy="242" r="22" fill="{seam}"/>
    <path d="M200 510 C 370 445 630 445 800 510 C 800 592 200 592 200 510 Z" fill="{brim}"
          stroke="{seam}" stroke-width="10"/>
    <g transform="translate(388 295) scale(0.56)">{art}</g>
  </g>
</svg>
"""
    out = os.path.join(MKDIR, f"{name}-mockup.svg")
    open(out, "w").write(svg)
    xml.dom.minidom.parse(out)
    print(f"wrote mockups/{name}-mockup.svg")
print("done, all valid XML")
