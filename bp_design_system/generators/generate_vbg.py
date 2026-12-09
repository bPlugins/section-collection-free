#!/usr/bin/env python3
"""bPlugins virtual backgrounds — 1920x1080, center kept clear for the person."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/virtual_background"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_WHITE = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', MARK)
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
W, H = 1920, 1080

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
    <radialGradient id="glow">
      <stop offset="0" stop-color="#146EF5" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#146EF5" stop-opacity="0"/>
    </radialGradient>
"""

def mark_at(cx, cy, s, op=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{op}">{which}</g>')

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="start", font=FONT):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.9):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def bg(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-building-blocks.svg"] = bg("bPlugins virtual background 01 — building blocks", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="960" cy="620" r="900" fill="url(#glow)"/>
  {blk(90, 120, 130, "url(#gBlue)", -8)}
  {blk(300, 330, 76, "url(#gViolet)", 12, 0.7)}
  {blk(120, 700, 100, "url(#gGreen)", 10, 0.8)}
  {blk(320, 900, 64, "url(#gOrange)", -12, 0.7)}
  {blk(1680, 190, 120, "url(#gOrange)", 10)}
  {blk(1530, 420, 70, "url(#gBlue)", -10, 0.7)}
  {blk(1740, 660, 96, "url(#gViolet)", -8, 0.8)}
  {blk(1560, 900, 80, "url(#gGreen)", 12, 0.7)}
  {lockup_at(1710, 90, 1.4, WORD_WHITE)}
  {txt(70, 1020, 24, "#bplugins", "#8FA3D0", 600, 5)}""")

FILES["02-light.svg"] = bg("bPlugins virtual background 02 — light", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <circle cx="60" cy="100" r="420" fill="#E3EEFE"/>
  <circle cx="1880" cy="1000" r="380" fill="#FFF1E3"/>
  {blk(160, 640, 72, "#E3EEFE", 10)}
  {blk(330, 880, 56, "#EFEAFE", -8)}
  {blk(1700, 340, 64, "#FFF1E3", 12)}
  {blk(1540, 130, 52, "#E7F8EE", -10)}
  {lockup_at(1710, 90, 1.4)}
  {txt(70, 1020, 24, "bplugins.com", "#8FA3D0", 600, 5)}""")

VIGNETTE = """
    <radialGradient id="clearCenter" cx="0.5" cy="0.55" r="0.62">
      <stop offset="0" stop-color="#F6F9FF" stop-opacity="1"/>
      <stop offset="0.7" stop-color="#F6F9FF" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#F6F9FF" stop-opacity="0"/>
    </radialGradient>
"""
MOTIF_TILE = f"""
    <pattern id="vbMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.55)">
      <g transform="translate(160 140) rotate(-6) scale(8)" opacity="0.14">{MARK}</g>
      <g transform="translate(1250 300) rotate(8 145 145)" stroke="#146EF5" stroke-width="16"
         fill="none" opacity="0.16">
        <rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>
        <rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/>
      </g>
      <text x="640" y="1250" font-family="Menlo, Consolas, monospace" font-size="320"
            fill="#485781" opacity="0.14" transform="rotate(-6 640 1250)">{{ }}</text>
      <g transform="translate(1600 1450)" opacity="0.16">
        <circle r="160" fill="none" stroke="#FF7A00" stroke-width="16"/>
        <path d="M-40 -70 L80 0 L-40 70 Z" fill="#FF7A00"/>
      </g>
      <g transform="translate(380 1750) rotate(4)" stroke="#146EF5" stroke-width="14" fill="none"
         stroke-linejoin="round" opacity="0.14">
        <path d="M0 -170 L147 -85 L147 85 L0 170 L-147 85 L-147 -85 Z"/>
        <path d="M-147 -85 L0 0 L147 -85 M0 0 L0 170"/>
      </g>
      <g transform="translate(1850 800) rotate(10)" fill="#485781" opacity="0.13">
        <ellipse cx="-10" cy="120" rx="62" ry="46" transform="rotate(-20 -10 120)"/>
        <rect x="40" y="-120" width="16" height="245" rx="8"/>
        <path d="M56 -120 C 120 -100, 150 -60, 140 0 C 120 -40, 90 -55, 56 -60 Z"/>
      </g>
    </pattern>
"""
FILES["03-icon-field.svg"] = bg("bPlugins virtual background 03 — icon field", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#vbMotifs)"/>
  <rect width="{W}" height="{H}" fill="url(#clearCenter)"/>
  <rect x="1490" y="52" width="380" height="80" rx="40" fill="#FFFFFF" stroke="#DCE4F5" stroke-width="2"/>
  {lockup_at(1680, 92, 1.35)}""", VIGNETTE + MOTIF_TILE)

FILES["04-spectrum-minimal.svg"] = bg("bPlugins virtual background 04 — spectrum minimal", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {mark_at(120, 1010, 14, 0.05, MARK_WHITE)}
  {lockup_at(1710, 90, 1.4, WORD_WHITE)}
  <rect x="0" y="{H - 22}" width="{W}" height="22" fill="url(#gBrand)"/>""")

LB, RB = "{", "}"
FILES["05-dev-dark.svg"] = bg("bPlugins virtual background 05 — dev dark", f"""
  <rect width="{W}" height="{H}" fill="#101828"/>
  {txt(60, 700, 640, LB, "#FFFFFF", 400, 0, "start", MONO).replace('fill="#FFFFFF"', 'fill="#FFFFFF" opacity="0.05"')}
  {txt(1620, 700, 640, RB, "#FFFFFF", 400, 0, "start", MONO).replace('fill="#FFFFFF"', 'fill="#FFFFFF" opacity="0.05"')}
  {lockup_at(1710, 90, 1.4, WORD_WHITE)}
  {txt(70, 1020, 26, "// building blocks for the web", "#485781", 600, 0, "start", MONO)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote virtual_background/{name}")
print("done, all valid XML")
