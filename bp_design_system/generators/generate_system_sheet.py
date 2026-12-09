#!/usr/bin/env python3
"""bPlugins design system sheet — one Figma-importable SVG style guide canvas."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
OUT = "/Users/hayat/Studio/bplugins-v2/design_system/design_system.svg"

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
W, H = 2400, 1800

def lockup_at(cx, cy, s, word=WORD_DARK, mk=MARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{mk}{word}</g>'

def mark_at(cx, cy, s, which=MARK):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{which}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="start", font=FONT):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def label(x, y, name, sub):
    return (txt(x, y, 20, name, "#070127", 600)
            + txt(x, y + 26, 17, sub, "#485781", 500, 0, "start", MONO))

def section(x, y, name):
    return txt(x, y, 24, name, "#8FA3D0", 700, 6)

COLORS = [
    ("Brand Blue", "#146EF5", False), ("Accent Orange", "#FF7A00", False),
    ("Navy", "#070127", False), ("Dev Dark", "#101828", False),
    ("Slate", "#485781", False), ("Light Slate", "#8FA3D0", False),
    ("Ghost Blue", "#F6F9FF", True), ("Hairline", "#DCE4F5", True),
]
GRADIENTS = [
    ("Blue", "gBlue", "#18D4FD → #0040E3"), ("Orange", "gOrange", "#FFB460 → #E47B00"),
    ("Violet", "gViolet", "#A997F7 → #856BFE"), ("Green", "gGreen", "#34E074 → #0B8E41"),
    ("Pink", "gPink", "#FC8CAD → #F64C7F"),
]
TINTS = [("Blue Tint", "#E3EEFE"), ("Orange Tint", "#FFF1E3"), ("Violet Tint", "#EFEAFE"),
         ("Green Tint", "#E7F8EE"), ("Pink Tint", "#FEEBF1")]

body = []

# header
body.append(mark_at(148, 100, 2.8))
body.append(txt(220, 116, 54, "bPlugins Design System", "#070127", 700))
body.append(txt(2300, 110, 22, "v1 · September 2026", "#485781", 500, 2, "end"))
body.append(f'<rect x="100" y="168" width="2200" height="3" fill="#DCE4F5"/>')

# logos
body.append(section(100, 232, "LOGOS"))
tiles = [("#FFFFFF", "logo-primary.svg", "for light backgrounds", WORD_DARK, MARK),
         ("#070127", "logo-reverse.svg", "for dark backgrounds", WORD_WHITE, MARK),
         ("url(#gSpectrumD)", "logo-mono-white.svg", "for gradients &amp; photos", WORD_WHITE, MARK_MONO)]
for i, (bg, fname, use, word, mk) in enumerate(tiles):
    x = 100 + i * 540
    border = ' stroke="#DCE4F5" stroke-width="2"' if bg == "#FFFFFF" else ""
    body.append(f'<rect x="{x}" y="260" width="500" height="210" rx="20" fill="{bg}"{border}/>')
    body.append(lockup_at(x + 250, 365, 1.9, word, mk))
    body.append(label(x, 512, use.replace("&amp;", "+"), f"material_design/logo/{fname}"))
# monochrome rule note
body.append(txt(1740, 300, 20, "Monochrome rule", "#070127", 700))
note = ["Never render both puzzle pieces one solid", "color — they merge. One-color contexts:",
        "body piece solid, accent piece at 50%", "opacity. On brand blue, the accent piece",
        "may stay orange instead."]
for j, line in enumerate(note):
    body.append(txt(1740, 334 + j * 30, 19, line, "#485781", 500))

# colors
body.append(section(100, 630, "COLOR"))
for i, (name, hexv, needs_border) in enumerate(COLORS):
    x = 100 + i * 284
    border = ' stroke="#DCE4F5" stroke-width="2"' if needs_border else ""
    body.append(f'<rect x="{x}" y="656" width="260" height="118" rx="16" fill="{hexv}"{border}/>')
    body.append(label(x, 808, name, hexv))

# gradients
body.append(section(100, 920, "GRADIENTS"))
for i, (name, gid, stops) in enumerate(GRADIENTS):
    x = 100 + i * 284
    body.append(f'<rect x="{x}" y="946" width="260" height="118" rx="16" fill="url(#{gid})"/>')
    body.append(label(x, 1098, name, stops))
body.append(f'<rect x="1520" y="946" width="780" height="118" rx="16" fill="url(#gSpectrum)"/>')
body.append(label(1520, 1098, "Spectrum — the signature accent",
                  "#146EF5 → #856BFE → #FF7A00 · thin bars, strips, trims"))

# tints
body.append(section(100, 1210, "PASTEL TINTS"))
for i, (name, hexv) in enumerate(TINTS):
    x = 100 + i * 284
    body.append(f'<rect x="{x}" y="1236" width="260" height="90" rx="16" fill="{hexv}" '
                f'stroke="#DCE4F5" stroke-width="1.5"/>')
    body.append(label(x, 1358, name, hexv))
# type specimen at right of tints
body.append(txt(1520, 1262, 20, "Type", "#070127", 700))
body.append(txt(1520, 1310, 40, "Helvetica Bold — Headlines", "#070127", 700))
body.append(txt(1520, 1352, 26, "while ( alive ) — Menlo for code motifs", "#485781", 600, 0, "start", MONO))

# motifs
body.append(section(100, 1470, "ICONS &amp; MOTIFS"))
CHIP_Y = 1496
chips = []
def chip(i, tint, inner):
    x = 100 + i * 190
    return (f'<rect x="{x}" y="{CHIP_Y}" width="150" height="150" rx="32" fill="{tint}"/>'
            f'<g transform="translate({x + 75} {CHIP_Y + 75})">{inner}</g>')
body.append(chip(0, "#EFF4FE", f'<g transform="translate(-41 -39) scale(2.2)">{MARK}</g>'))
body.append(chip(1, "#EFF4FE",
    '<g fill="none" stroke="#146EF5" stroke-width="9"><rect x="-38" y="-38" width="32" height="32" rx="9"/>'
    '<rect x="6" y="-38" width="32" height="32" rx="9"/><rect x="-38" y="6" width="32" height="32" rx="9"/>'
    '<rect x="6" y="6" width="32" height="32" rx="9"/></g>'))
body.append(chip(2, "#E7F8EE",
    f'<text x="0" y="24" text-anchor="middle" font-family="{MONO}" font-size="72" fill="#0B8E41">{{ }}</text>'))
body.append(chip(3, "#FFF1E3",
    '<circle r="38" fill="none" stroke="#FF7A00" stroke-width="9"/><path d="M-11 -19 L23 0 L-11 19 Z" fill="#FF7A00"/>'))
body.append(chip(4, "#EFEAFE",
    '<g fill="none" stroke="#856BFE" stroke-width="8" stroke-linejoin="round">'
    '<path d="M0 -44 L38 -22 L38 22 L0 44 L-38 22 L-38 -22 Z"/><path d="M-38 -22 L0 0 L38 -22 M0 0 L0 44"/></g>'))
body.append(chip(5, "#FEEBF1",
    '<g fill="#F64C7F" transform="scale(0.45) translate(0 -20)">'
    '<ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>'
    '<rect x="40" y="-120" width="16" height="245" rx="8"/>'
    '<path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/></g>'))
body.append(txt(100, 1690, 19, "Puzzle · Blocks · Braces · Play · Cube · Note — stroke icons, never emoji",
                "#485781", 500))
# gradient block + spectrum bar + mono demo
body.append(f'<rect x="1330" y="{CHIP_Y + 10}" width="130" height="130" rx="31" fill="url(#gBlue)" '
            f'transform="rotate(-8 1395 {CHIP_Y + 75})"/>')
body.append(f'<rect x="1540" y="{CHIP_Y + 60}" width="300" height="22" rx="11" fill="url(#gSpectrum)"/>')
body.append(f'<rect x="1920" y="{CHIP_Y}" width="150" height="150" rx="32" fill="url(#gSpectrumD)"/>')
body.append(mark_at(1995, CHIP_Y + 75, 2.4, MARK_MONO))
body.append(txt(1330, 1690, 19, "Gradient block · spectrum bar · monochrome mark on gradient",
                "#485781", 500))

# footer
body.append(txt(100, 1766, 19,
                "Full library: wallpaper/ + material_design/ — every asset is SVG and imports "
                "directly into Figma. Docs: design_system/design.md", "#8FA3D0", 500))

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <title>bPlugins Design System</title>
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
    <linearGradient id="gPink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FC8CAD"/><stop offset="1" stop-color="#F64C7F"/>
    </linearGradient>
    <linearGradient id="gSpectrum" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gSpectrumD" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="#FBFCFF"/>
{chr(10).join(body)}
</svg>
"""
open(OUT, "w").write(svg)
xml.dom.minidom.parse(OUT)
print(f"wrote design_system/design_system.svg ({len(svg)/1024:.0f} KB) — valid XML")
