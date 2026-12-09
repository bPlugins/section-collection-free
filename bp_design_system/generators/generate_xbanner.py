#!/usr/bin/env python3
"""bPlugins X (Twitter) headers — 1500x500, content clear of the avatar zone (bottom-left)."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/x_banner"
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
W, H = 1500, 500
CX = 750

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

def banner(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-building-blocks.svg"] = banner("bPlugins X header 01 — building blocks", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {blk(1300, 70, 76, "url(#gOrange)", 10)}
  {blk(1390, 290, 58, "url(#gBlue)", -10, 0.8)}
  {blk(1230, 390, 48, "url(#gViolet)", 12, 0.7)}
  {blk(470, 60, 52, "url(#gGreen)", -8, 0.6)}
  {blk(660, 400, 42, "url(#gViolet)", 10, 0.5)}
  {lockup_at(CX, 200, 1.9, WORD_WHITE)}
  {txt(CX, 335, 30, "Building blocks for the web · bplugins.com", "#8FA3D0", 500, 2)}
  <rect x="0" y="{H - 10}" width="{W}" height="10" fill="url(#gBrand)"/>""")

FILES["02-light.svg"] = banner("bPlugins X header 02 — light", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <circle cx="1460" cy="50" r="280" fill="#E3EEFE"/>
  <circle cx="1380" cy="500" r="210" fill="#FFF1E3"/>
  {blk(500, 70, 48, "#EFEAFE", 10)}
  {blk(700, 390, 40, "#E7F8EE", -8)}
  {lockup_at(CX, 200, 1.9)}
  {txt(CX, 335, 30, "Building blocks for the web · bplugins.com", "#485781", 500, 2)}""")

FILES["03-gradient-horizon.svg"] = banner("bPlugins X header 03 — gradient horizon", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <ellipse cx="470" cy="640" rx="680" ry="440" fill="url(#hzBlue)"/>
  <ellipse cx="950" cy="690" rx="740" ry="470" fill="url(#hzViolet)"/>
  <ellipse cx="1380" cy="640" rx="680" ry="440" fill="url(#hzOrange)"/>
  <circle cx="580" cy="100" r="3" fill="#FFFFFF" opacity="0.25"/>
  <circle cx="1120" cy="75" r="2.5" fill="#FFFFFF" opacity="0.2"/>
  <circle cx="1350" cy="150" r="3" fill="#FFFFFF" opacity="0.22"/>
  <circle cx="840" cy="120" r="2.5" fill="#FFFFFF" opacity="0.18"/>
  {lockup_at(CX, 190, 1.9, WORD_WHITE, MARK_MONO)}
  {txt(CX, 325, 30, "Building blocks for the web", "#C7D2F0", 500, 3)}""")

MOTIF_TILE = f"""
    <pattern id="xMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.3)">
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
FILES["04-icon-field.svg"] = banner("bPlugins X header 04 — icon field", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#xMotifs)"/>
  <rect x="340" y="130" width="820" height="140" rx="70" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="2"/>
  {lockup_at(CX, 200, 1.8)}
  {txt(CX, 355, 29, "Building blocks for the web · bplugins.com", "#485781", 600, 2)}""", MOTIF_TILE)

FILES["05-think-build-ship.svg"] = banner("bPlugins X header 05 — think build ship", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {txt(720, 235, 76, "THINK. BUILD. SHIP", "#FFFFFF", 700, 4)}
  {mark_at(1250, 208, 1.9)}
  {txt(CX, 340, 28, "bplugins.com", "#8FA3D0", 600, 4)}
  <rect x="0" y="{H - 10}" width="{W}" height="10" fill="url(#gBrand)"/>""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote x_banner/{name}")
print("done, all valid XML")
