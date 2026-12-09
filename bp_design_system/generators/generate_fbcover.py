#!/usr/bin/env python3
"""bPlugins Facebook profile covers — 820x312, content in the mobile-safe center."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/facebook_cover"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 820, 312
CX = 410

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

def lockup_at(cx, cy, s, word=WORD_DARK, mk=MARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{mk}{word}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle"):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.9):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def cover(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-building-blocks.svg"] = cover("bPlugins Facebook cover 01 — building blocks", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {blk(28, 38, 36, "url(#gOrange)", 10)}
  {blk(756, 46, 40, "url(#gBlue)", -10)}
  {blk(52, 236, 30, "url(#gViolet)", 12, 0.7)}
  {blk(742, 228, 34, "url(#gGreen)", -8, 0.75)}
  {blk(190, 250, 22, "url(#gBlue)", 8, 0.5)}
  {blk(620, 46, 24, "url(#gViolet)", -12, 0.5)}
  {lockup_at(CX, 125, 1.0, WORD_WHITE)}
  {txt(CX, 200, 16, "Building blocks for the web · bplugins.com", "#8FA3D0", 500, 1)}
  <rect x="0" y="{H - 6}" width="{W}" height="6" fill="url(#gBrand)"/>""")

FILES["02-light.svg"] = cover("bPlugins Facebook cover 02 — light", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <circle cx="30" cy="20" r="130" fill="#E3EEFE"/>
  <circle cx="800" cy="300" r="120" fill="#FFF1E3"/>
  {blk(700, 60, 26, "#EFEAFE", 10)}
  {blk(120, 230, 22, "#E7F8EE", -8)}
  {lockup_at(CX, 125, 1.0)}
  {txt(CX, 200, 16, "Building blocks for the web · bplugins.com", "#485781", 500, 1)}""")

FILES["03-gradient-horizon.svg"] = cover("bPlugins Facebook cover 03 — gradient horizon", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <ellipse cx="240" cy="400" rx="380" ry="280" fill="url(#hzBlue)"/>
  <ellipse cx="520" cy="430" rx="420" ry="300" fill="url(#hzViolet)"/>
  <ellipse cx="760" cy="400" rx="380" ry="280" fill="url(#hzOrange)"/>
  <circle cx="300" cy="55" r="1.8" fill="#FFFFFF" opacity="0.25"/>
  <circle cx="560" cy="40" r="1.5" fill="#FFFFFF" opacity="0.2"/>
  <circle cx="680" cy="90" r="1.8" fill="#FFFFFF" opacity="0.22"/>
  {lockup_at(CX, 120, 1.0, WORD_WHITE, MARK_MONO)}
  {txt(CX, 195, 16, "Building blocks for the web", "#C7D2F0", 500, 2)}""")

MOTIF_TILE = f"""
    <pattern id="fbMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.16)">
      <g transform="translate(160 140) rotate(-6) scale(8)" opacity="0.13">{MARK}</g>
      <g transform="translate(1250 300) rotate(8 145 145)" stroke="#146EF5" stroke-width="16"
         fill="none" opacity="0.15">
        <rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>
        <rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/>
      </g>
      <text x="640" y="1250" font-family="Menlo, Consolas, monospace" font-size="320"
            fill="#485781" opacity="0.13" transform="rotate(-6 640 1250)">{{ }}</text>
      <g transform="translate(1600 1450)" opacity="0.15">
        <circle r="160" fill="none" stroke="#FF7A00" stroke-width="16"/>
        <path d="M-40 -70 L80 0 L-40 70 Z" fill="#FF7A00"/>
      </g>
      <g transform="translate(380 1750) rotate(4)" stroke="#146EF5" stroke-width="14" fill="none"
         stroke-linejoin="round" opacity="0.13">
        <path d="M0 -170 L147 -85 L147 85 L0 170 L-147 85 L-147 -85 Z"/>
        <path d="M-147 -85 L0 0 L147 -85 M0 0 L0 170"/>
      </g>
    </pattern>
"""
FILES["04-icon-field.svg"] = cover("bPlugins Facebook cover 04 — icon field", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#fbMotifs)"/>
  <rect x="240" y="88" width="340" height="66" rx="33" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="1.5"/>
  {lockup_at(CX, 121, 0.92)}
  {txt(CX, 205, 15, "Building blocks for the web · bplugins.com", "#485781", 600, 1)}""", MOTIF_TILE)

FILES["05-think-build-ship.svg"] = cover("bPlugins Facebook cover 05 — think build ship", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {txt(390, 140, 38, "THINK. BUILD. SHIP", "#FFFFFF", 700, 2)}
  {mark_at(650, 127, 0.95)}
  {txt(CX, 200, 15, "bplugins.com", "#8FA3D0", 600, 2)}
  <rect x="0" y="{H - 6}" width="{W}" height="6" fill="url(#gBrand)"/>""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote facebook_cover/{name}")
print("done, all valid XML")
