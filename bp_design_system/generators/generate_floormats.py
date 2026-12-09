#!/usr/bin/env python3
"""bPlugins floor mats — 3ft x 5ft (60 x 36 in) printed entrance mats, bold for carpet print."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/floormat"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_WHITE = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', MARK)
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
W, H = 6000, 3600

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gBrandV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#18D4FD"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
"""

def mark_at(cx, cy, s, opacity=1, white=False):
    m = MARK_WHITE if white else MARK
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{opacity}">{m}</g>')

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def word_at(cx, cy, s, word=WORD_WHITE):
    return f'<g transform="translate({cx - 125.5 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{word}</g>'

def txt(x, y, size, content, fill, weight=700, ls=0, anchor="middle", op=1, font=FONT):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def mat(title, body):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="60in" height="36in" viewBox="0 0 {W} {H}">
  <title>{title}</title>
  <defs>{GRADS}
    <clipPath id="matClip"><rect width="{W}" height="{H}" rx="80"/></clipPath>
  </defs>
  <g clip-path="url(#matClip)">
{body}
  </g>
</svg>
"""

FILES = {}

# 01 — welcome
FILES["01-welcome.svg"] = mat("bPlugins floor mat 01 — welcome, 3x5 ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <rect x="100" y="100" width="{W - 200}" height="{H - 200}" rx="60" fill="none"
        stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="14"/>
  {lockup_at(3000, 1400, 14, WORD_WHITE)}
  <rect x="2650" y="1930" width="700" height="40" rx="20" fill="url(#gBrand)"/>
  {txt(3000, 2750, 380, "WELCOME", "#FFFFFF", 700, 120)}""")

# 02 — hello code
code = ('<text x="3000" y="1900" text-anchor="middle" font-family="' + MONO + '" '
        'font-size="340" font-weight="700">'
        '<tspan fill="#856BFE">&lt;?php </tspan>'
        '<tspan fill="#18D4FD">echo </tspan>'
        "<tspan fill=\"#FF7A00\">'welcome'</tspan>"
        '<tspan fill="#FFFFFF">;</tspan>'
        '<tspan fill="#856BFE"> ?&gt;</tspan></text>')
FILES["02-hello-code.svg"] = mat("bPlugins floor mat 02 — php welcome, 3x5 ft", f"""
  <rect width="{W}" height="{H}" fill="#101828"/>
  <rect x="100" y="100" width="{W - 200}" height="{H - 200}" rx="60" fill="none"
        stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="14"/>
  {code}
  {mark_at(3000, 2550, 9)}""")

# 03 — big mark
FILES["03-big-mark.svg"] = mat("bPlugins floor mat 03 — big mark, 3x5 ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <rect x="100" y="100" width="{W - 200}" height="{H - 200}" rx="60" fill="none"
        stroke="#FFFFFF" stroke-opacity="0.15" stroke-width="14"/>
  {mark_at(1700, 1800, 75)}
  {txt(4400, 1950, 400, "#bplugins", "#FFFFFF", 700, 10)}""")

# 04 — icon field
BR = "{ }"
def grid2x2(x, y, rot, op):
    return (f'<g transform="translate({x} {y}) rotate({rot})" stroke="#FFFFFF" stroke-width="18"'
            f' fill="none" opacity="{op}">'
            '<rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>'
            '<rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/></g>')
def play(x, y, op):
    return (f'<g transform="translate({x} {y})" opacity="{op}">'
            '<circle r="170" fill="none" stroke="#FFFFFF" stroke-width="18"/>'
            '<path d="M-45 -75 L85 0 L-45 75 Z" fill="#FFFFFF"/></g>')
def cube(x, y, rot, op):
    return (f'<g transform="translate({x} {y}) rotate({rot})" stroke="#FFFFFF" stroke-width="16" '
            f'fill="none" stroke-linejoin="round" opacity="{op}">'
            '<path d="M0 -180 L156 -90 L156 90 L0 180 L-156 90 L-156 -90 Z"/>'
            '<path d="M-156 -90 L0 0 L156 -90 M0 0 L0 180"/></g>')
def note(x, y, rot, op):
    return (f'<g transform="translate({x} {y}) rotate({rot})" fill="#FFFFFF" opacity="{op}">'
            '<ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>'
            '<rect x="40" y="-120" width="16" height="245" rx="8"/>'
            '<path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/></g>')
def braces(x, y, rot, op):
    return (f'<text x="{x}" y="{y}" font-family="{MONO}" font-size="380" fill="#FFFFFF" '
            f'opacity="{op}" transform="rotate({rot} {x} {y})">' + BR + '</text>')

motifs = "\n  ".join([
    mark_at(520, 520, 9, .3, True), grid2x2(1450, 300, 8, .3),
    braces(2650, 700, -4, .25), play(4050, 480, .3), cube(5250, 620, 6, .28),
    note(5480, 1650, 10, .25), mark_at(5100, 2850, 8, .3, True),
    grid2x2(3800, 2950, -8, .28), braces(2450, 3300, 5, .25), play(1300, 3050, .28),
    cube(480, 2680, -8, .26), note(700, 1700, -12, .25),
    '<circle cx="3620" cy="380" r="26" fill="#FFFFFF" opacity="0.3"/>',
    '<circle cx="2050" cy="3350" r="26" fill="#FFFFFF" opacity="0.3"/>',
])
FILES["04-icon-field.svg"] = mat("bPlugins floor mat 04 — icon field, 3x5 ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {motifs}
  <rect x="1800" y="1450" width="2400" height="700" rx="350" fill="#FFFFFF"/>
  {lockup_at(3000, 1800, 10)}""")

# 05 — split panel
FILES["05-split-panel.svg"] = mat("bPlugins floor mat 05 — split panel, 3x5 ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <rect width="2200" height="{H}" fill="#146EF5"/>
  <rect x="2180" width="44" height="{H}" fill="url(#gBrandV)"/>
  <g transform="translate({1100 - 18.73 * 42:.1f} {1800 - 17.64 * 42:.1f}) scale(42)">{MARK.replace('#146EF5', '#FFFFFF')}</g>
  {word_at(4100, 1650, 19)}
  <rect x="3750" y="2250" width="700" height="40" rx="20" fill="url(#gBrand)"/>
  {txt(4100, 2700, 200, "bplugins.com", "#FFFFFF", 600, 20, "middle", .7)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote floormat/{name} ({len(content)/1024:.0f} KB)")
print("done, all valid XML")
