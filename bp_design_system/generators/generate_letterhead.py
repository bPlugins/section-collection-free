#!/usr/bin/env python3
"""bPlugins letterhead — A4 (210 x 297 mm), five variants matching the envelope family."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/letterhead"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
MARK_WHITE = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', MARK)
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
W, H = 2100, 2970  # 10 units per mm

EMAIL, PHONE, SITE = "hello@bplugins.com", "+880 1712 345 678", "bplugins.com"

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gBrandV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#18D4FD"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gDiag" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
"""

MOTIF_TILE = f"""
    <pattern id="lhMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.45)">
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

def mark_at(cx, cy, s, opacity=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{opacity}">{which}</g>')

def txt(x, y, size, content, fill, weight=500, ls=2, anchor="start", op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def header_lockup(x=150):
    return f'<g transform="translate({x} 140) scale(2.5)">{MARK}{WORD_DARK}</g>'

def contacts_right(y0=170, fill="#485781"):
    return "\n  ".join(txt(1950, y0 + i * 46, 32, line, fill, 500, 2, "end")
                       for i, line in enumerate((EMAIL, PHONE, SITE)))

def sheet(title, body, extra_defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}{extra_defs}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-classic.svg"] = sheet("bPlugins letterhead 01 — classic, A4", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {header_lockup()}
  {contacts_right()}
  <rect x="150" y="345" width="1800" height="3" fill="#DCE4F5"/>
  {txt(1050, 2885, 32, SITE, "#485781", 600, 8, "middle", .9)}
  <rect x="0" y="{H - 25}" width="{W}" height="25" fill="url(#gBrand)"/>""")

FILES["02-watermark.svg"] = sheet("bPlugins letterhead 02 — watermark, A4", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {mark_at(1780, 2420, 28, 0.04)}
  <rect x="60" y="60" width="{W - 120}" height="{H - 120}" rx="40" fill="none"
        stroke="#DCE4F5" stroke-width="4"/>
  {header_lockup()}
  {contacts_right()}
  <rect x="150" y="2740" width="44" height="44" rx="11" fill="#FFB460"
        transform="rotate(12 172 2762)"/>
  {txt(1050, 2885, 32, SITE, "#485781", 600, 8, "middle", .9)}""")

FILES["03-navy-band.svg"] = sheet("bPlugins letterhead 03 — navy band, A4", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <rect width="180" height="{H}" fill="#070127"/>
  <rect x="180" width="12" height="{H}" fill="url(#gBrandV)"/>
  {mark_at(90, 200, 3.5)}
  <g transform="translate(280 140) scale(2.5)">{MARK}{WORD_DARK}</g>
  {contacts_right()}
  {txt(280, 2885, 32, SITE, "#485781", 600, 8, "start", .9)}""")

FILES["04-icon-strip.svg"] = sheet("bPlugins letterhead 04 — icon strip, A4", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <rect x="0" y="2720" width="{W}" height="250" fill="#F6F9FF"/>
  <rect x="0" y="2720" width="{W}" height="250" fill="url(#lhMotifs)"/>
  <rect x="0" y="2720" width="{W}" height="3" fill="#DCE4F5"/>
  {header_lockup()}
  {contacts_right()}
  {txt(1050, 2860, 34, SITE, "#485781", 600, 8, "middle")}""", MOTIF_TILE)

FILES["05-gradient-corner.svg"] = sheet("bPlugins letterhead 05 — gradient corner, A4", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  <path d="M1500 0 L2100 0 L2100 440 Z" fill="url(#gDiag)"/>
  {mark_at(1905, 140, 4.5, 1, MARK_MONO)}
  {header_lockup()}
  <rect x="150" y="2730" width="1800" height="3" fill="#DCE4F5"/>
  {contacts_right(2800)}
  {txt(150, 2846, 32, SITE, "#485781", 600, 8, "start", .9)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote letterhead/{name} ({len(content)/1024:.0f} KB)")
print("done, all valid XML")
