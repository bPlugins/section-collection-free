#!/usr/bin/env python3
"""bPlugins tumbler wraps — 20 oz skinny tumbler, 9.3 x 8.2 in full wrap."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/tumbler"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 930, 820  # 100 units per inch
ZA, ZB = 232.5, 697.5  # front/back zone centers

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

def mark_at(cx, cy, s, which=MARK):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{which}</g>'

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle"):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.85):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def wrap(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="9.3in" height="8.2in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-classic-white.svg"] = wrap("bPlugins tumbler 01 — classic white, 20oz wrap", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {lockup_at(ZA, 390, 1.3)}
  {lockup_at(ZB, 390, 1.3)}
  <rect x="{ZA - 60}" y="455" width="120" height="8" rx="4" fill="url(#gBrand)"/>
  <rect x="{ZB - 60}" y="455" width="120" height="8" rx="4" fill="url(#gBrand)"/>""")

FILES["02-navy.svg"] = wrap("bPlugins tumbler 02 — navy, 20oz wrap", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {lockup_at(ZA, 390, 1.3, WORD_WHITE)}
  {lockup_at(ZB, 390, 1.3, WORD_WHITE)}
  {blk(40, 60, 42, "url(#gOrange)", -10)}
  {blk(850, 55, 46, "url(#gBlue)", 8)}
  {blk(70, 690, 36, "url(#gViolet)", 12)}
  {blk(830, 700, 40, "url(#gGreen)", -8)}
  {blk(445, 120, 30, "url(#gViolet)", 10, 0.6)}
  {blk(455, 660, 28, "url(#gOrange)", -12, 0.6)}
  <circle cx="300" cy="140" r="4" fill="#FFFFFF" opacity="0.3"/>
  <circle cx="640" cy="680" r="3" fill="#FFFFFF" opacity="0.25"/>
  <rect x="0" y="{H - 16}" width="{W}" height="16" fill="url(#gBrand)"/>""")

MOTIF_TILE = f"""
    <pattern id="tbMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.35)">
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

FILES["03-icon-field.svg"] = wrap("bPlugins tumbler 03 — icon field, 20oz wrap", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#tbMotifs)"/>
  <rect x="{ZA - 150}" y="345" width="300" height="90" rx="45" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="2"/>
  <rect x="{ZB - 150}" y="345" width="300" height="90" rx="45" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="2"/>
  {lockup_at(ZA, 390, 1.2)}
  {lockup_at(ZB, 390, 1.2)}""", MOTIF_TILE)

repeat_rows = []
for i in range(6):
    cy = 80 + i * 132
    for k in range(0, 3):
        a, b = 130 + k * 340, 300 + k * 340
        if i % 2 == 0:
            repeat_rows.append(lockup_at(a, cy, 0.9))
            repeat_rows.append(mark_at(b, cy, 1.1))
        else:
            repeat_rows.append(mark_at(a, cy, 1.1))
            repeat_rows.append(txt(b, cy + 9, 26, "#bplugins", "#485781", 700, 1))
FILES["04-step-repeat.svg"] = wrap("bPlugins tumbler 04 — step and repeat, 20oz wrap", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {"".join(repeat_rows)}""")

FILES["05-big-mark.svg"] = wrap("bPlugins tumbler 05 — big mark, 20oz wrap", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {mark_at(0, 410, 14)}
  {mark_at(930, 410, 14)}
  {lockup_at(465, 380, 1.4)}
  {txt(465, 460, 22, "CRAFTING POWERFUL PLUGINS", "#485781", 600, 4)}
  {blk(390, 170, 30, "url(#gOrange)", 12)}
  {blk(520, 620, 26, "url(#gBlue)", -8)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote tumbler/{name}")
print("done, all valid XML")
