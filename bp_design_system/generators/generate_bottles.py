#!/usr/bin/env python3
"""bPlugins water bottle wraps (8.5 x 5 in band, 500ml stainless) + bottle mockups."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/water_bottle"
MDIR = os.path.join(ODIR, "mockups")
os.makedirs(MDIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 850, 500  # 100 units per inch
ZA, ZB = 212.5, 637.5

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

def txt(x, y, size, content, fill, weight=600, ls=0):
    return (f'<text x="{x}" y="{y}" text-anchor="middle" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.85):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def wrap(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="8.5in" height="5in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-classic-white.svg"] = wrap("bPlugins bottle wrap 01 — classic white, 8.5 x 5 in", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {lockup_at(ZA, 235, 1.15)}
  {lockup_at(ZB, 235, 1.15)}
  <rect x="{ZA - 55}" y="290" width="110" height="7" rx="3.5" fill="url(#gBrand)"/>
  <rect x="{ZB - 55}" y="290" width="110" height="7" rx="3.5" fill="url(#gBrand)"/>""")

FILES["02-navy.svg"] = wrap("bPlugins bottle wrap 02 — navy, 8.5 x 5 in", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {lockup_at(ZA, 235, 1.15, WORD_WHITE)}
  {lockup_at(ZB, 235, 1.15, WORD_WHITE)}
  {blk(35, 40, 34, "url(#gOrange)", -10)}
  {blk(780, 38, 36, "url(#gBlue)", 8)}
  {blk(55, 415, 30, "url(#gViolet)", 12)}
  {blk(765, 420, 32, "url(#gGreen)", -8)}
  {blk(410, 80, 24, "url(#gViolet)", 10, 0.6)}
  {blk(415, 400, 22, "url(#gOrange)", -12, 0.6)}
  <rect x="0" y="{H - 12}" width="{W}" height="12" fill="url(#gBrand)"/>""")

MOTIF_TILE = f"""
    <pattern id="wbMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.3)">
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
    </pattern>
"""

FILES["03-icon-field.svg"] = wrap("bPlugins bottle wrap 03 — icon field, 8.5 x 5 in", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  <rect width="{W}" height="{H}" fill="url(#wbMotifs)"/>
  <rect x="{ZA - 130}" y="197" width="260" height="80" rx="40" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="2"/>
  <rect x="{ZB - 130}" y="197" width="260" height="80" rx="40" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="2"/>
  {lockup_at(ZA, 237, 1.05)}
  {lockup_at(ZB, 237, 1.05)}""", MOTIF_TILE)

rows = []
for i in range(4):
    cy = 70 + i * 120
    for k in range(0, 3):
        a, b = 120 + k * 320, 280 + k * 320
        if i % 2 == 0:
            rows.append(lockup_at(a, cy, 0.8))
            rows.append(mark_at(b, cy, 1.0))
        else:
            rows.append(mark_at(a, cy, 1.0))
            rows.append(txt(b, cy + 8, 24, "#bplugins", "#485781", 700, 1))
FILES["04-step-repeat.svg"] = wrap("bPlugins bottle wrap 04 — step and repeat, 8.5 x 5 in", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {"".join(rows)}""")

FILES["05-big-mark.svg"] = wrap("bPlugins bottle wrap 05 — big mark, 8.5 x 5 in", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {mark_at(0, 250, 8)}
  {mark_at(850, 250, 8)}
  {lockup_at(425, 230, 1.2)}
  {txt(425, 300, 20, "CRAFTING POWERFUL PLUGINS", "#485781", 600, 3)}
  {blk(360, 90, 24, "url(#gOrange)", 12)}
  {blk(470, 390, 20, "url(#gBlue)", -8)}""")

for name, content in FILES.items():
    open(os.path.join(ODIR, name), "w").write(content)
    xml.dom.minidom.parse(os.path.join(ODIR, name))
    print(f"wrote water_bottle/{name}")

# ------------------------------------------------------------------ mockups
BODY = ("M 560 222 L 640 222 C 702 244 745 285 745 345 L 745 968 C 745 1000 728 1016 696 1016 "
        "L 504 1016 C 472 1016 455 1000 455 968 L 455 345 C 455 285 498 244 560 222 Z")
SLICES = {"05-big-mark": 227.5}

def parts_of(name):
    s = open(os.path.join(ODIR, f"{name}.svg")).read()
    return (s.split("<defs>", 1)[1].split("</defs>", 1)[0],
            s.split("</defs>", 1)[1].rsplit("</svg>", 1)[0])

for name in [n[:-4] for n in FILES]:
    defs, art = parts_of(name)
    sx = SLICES.get(name, 15)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <title>bPlugins water bottle mockup — {name}</title>
  <defs>{defs}
    <clipPath id="wbodyClip"><path d="{BODY}"/></clipPath>
    <clipPath id="wsliceClip"><rect x="{sx}" y="0" width="395" height="500"/></clipPath>
    <linearGradient id="wcyl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000000" stop-opacity="0.16"/>
      <stop offset="0.13" stop-color="#000000" stop-opacity="0.04"/>
      <stop offset="0.32" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.72" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.9" stop-color="#000000" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="wsheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.14" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="0.24" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="0.36" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="#EEF2F8"/>
  <ellipse cx="600" cy="1050" rx="230" ry="20" fill="#000000" opacity="0.10"/>
  <rect x="545" y="112" width="110" height="82" rx="20" fill="#070127"/>
  <rect x="558" y="192" width="84" height="32" fill="#FDFDFE" stroke="#C9D2E4" stroke-width="3"/>
  <path d="{BODY}" fill="#FDFDFE"/>
  <g clip-path="url(#wbodyClip)">
    <g transform="translate(455 420) scale(0.734) translate(-{sx} 0)">
      <g clip-path="url(#wsliceClip)">{art}</g>
    </g>
    <rect x="440" y="210" width="320" height="830" fill="url(#wcyl)"/>
    <rect x="440" y="210" width="320" height="830" fill="url(#wsheen)"/>
  </g>
  <path d="{BODY}" fill="none" stroke="#C9D2E4" stroke-width="4"/>
</svg>
"""
    out = os.path.join(MDIR, f"{name}-mockup.svg")
    open(out, "w").write(svg)
    xml.dom.minidom.parse(out)
    print(f"wrote mockups/{name}-mockup.svg")
print("done, all valid XML")
