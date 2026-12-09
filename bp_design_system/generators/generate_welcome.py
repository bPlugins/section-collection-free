#!/usr/bin/env python3
"""bPlugins new-team-member welcome posts — 1080x1080 social square, five variants."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/social_welcome"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_WHITE = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#FFFFFF"', MARK)
MARK_WO = MARK.replace("#146EF5", "#FFFFFF")
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
S = 1080

NAME, ROLE = "Abu Hayat Polash", "WORDPRESS DEVELOPER"

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gDiag" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/>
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

def mark_at(cx, cy, s, op=1, which=MARK):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{op}">{which}</g>')

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def txt(x, y, size, content, fill, weight=700, ls=0, anchor="middle"):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.9):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def photo(cx, cy, r, ring="url(#gBrand)", pid="p1"):
    return (f'<clipPath id="{pid}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#EFF4FE"/>'
            f'<g clip-path="url(#{pid})" fill="#C0CDE4">'
            f'<circle cx="{cx}" cy="{cy - r * 0.22:.0f}" r="{r * 0.36:.0f}"/>'
            f'<ellipse cx="{cx}" cy="{cy + r * 0.88:.0f}" rx="{r * 0.6:.0f}" ry="{r * 0.48:.0f}"/></g>'
            f'<circle cx="{cx}" cy="{cy}" r="{r + 12}" fill="none" stroke="{ring}" stroke-width="10"/>')

def post(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{S}" height="{S}" '
            f'viewBox="0 0 {S} {S}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n{body}\n</svg>\n')

FILES = {}

FILES["01-classic-navy.svg"] = post("bPlugins welcome post 01 — classic navy, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="#070127"/>
  {blk(70, 120, 56, "url(#gOrange)", 12)}
  {blk(950, 90, 48, "url(#gBlue)", -10)}
  {blk(90, 900, 44, "url(#gViolet)", 8)}
  {blk(960, 860, 52, "url(#gGreen)", -8)}
  {blk(190, 430, 34, "url(#gBlue)", 14, 0.7)}
  {blk(880, 470, 38, "url(#gOrange)", -12, 0.7)}
  {lockup_at(540, 105, 2.2, WORD_WHITE)}
  {txt(540, 268, 58, "Welcome to the", "#FFFFFF")}
  {txt(540, 352, 74, "bPlugins family!", "url(#gBrand)")}
  {photo(540, 610, 170, "url(#gBrand)", "p01")}
  {txt(540, 890, 56, NAME, "#FFFFFF")}
  {txt(540, 940, 27, ROLE, "#8FA3D0", 600, 5)}
  {txt(540, 1020, 25, "#bplugins", "#485781", 600, 6)}
  <rect x="0" y="{S - 12}" width="{S}" height="12" fill="url(#gBrand)"/>""")

RCX = (1080 + 374) / 2
FILES["02-split-panel.svg"] = post("bPlugins welcome post 02 — split panel, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="#FFFFFF"/>
  <rect width="360" height="{S}" fill="#146EF5"/>
  <rect x="360" width="14" height="{S}" fill="url(#gDiag)"/>
  {mark_at(180, 210, 6, 1, MARK_WO)}
  {txt(55, 800, 48, "NEW", "#FFFFFF", 700, 6, "start")}
  {txt(55, 865, 48, "TEAM", "#FFFFFF", 700, 6, "start")}
  {txt(55, 930, 48, "MEMBER", "#FFFFFF", 700, 6, "start")}
  {lockup_at(RCX, 150, 2)}
  {photo(RCX, 450, 150, "#146EF5", "p02")}
  {txt(RCX, 700, 54, NAME, "#070127")}
  {txt(RCX, 748, 26, ROLE, "#485781", 600, 5)}
  {txt(RCX, 845, 30, "Welcome to the bPlugins family!", "url(#gDiag)", 700)}
  {txt(RCX, 990, 24, "#bplugins", "#8FA3D0", 600, 6)}""")

FILES["03-gradient.svg"] = post("bPlugins welcome post 03 — gradient, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="url(#gDiag)"/>
  <g transform="translate({540 - 99.7 * 2.2:.1f} {105 - 20 * 2.2:.1f}) scale(2.2)">{MARK_MONO}{WORD_WHITE}</g>
  <rect x="140" y="200" width="800" height="700" rx="40" fill="#FFFFFF"/>
  {photo(540, 440, 150, "url(#gDiag)", "p03")}
  {txt(540, 690, 54, NAME, "#070127")}
  {txt(540, 738, 26, ROLE, "#485781", 600, 5)}
  {txt(540, 830, 31, "Welcome to the bPlugins family!", "#070127", 700)}
  {txt(540, 990, 26, "#bplugins", "#FFFFFF", 600, 6)}""")

MOTIF_TILE = f"""
  <defs>
    <pattern id="swMotifs" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale(0.32)">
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
  </defs>"""

FILES["04-icon-field.svg"] = post("bPlugins welcome post 04 — icon field, 1080x1080", f"""{MOTIF_TILE}
  <rect width="{S}" height="{S}" fill="#F6F9FF"/>
  <rect width="{S}" height="{S}" fill="url(#swMotifs)"/>
  <rect x="120" y="140" width="840" height="800" rx="36" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="4"/>
  {lockup_at(540, 250, 2.1)}
  {photo(540, 480, 145, "url(#gBrand)", "p04")}
  {txt(540, 725, 54, NAME, "#070127")}
  {txt(540, 772, 26, ROLE, "#485781", 600, 5)}
  {txt(540, 865, 31, "Welcome to the bPlugins family!", "url(#gBrand)", 700)}
  {txt(540, 1010, 24, "bplugins.com", "#485781", 600, 6)}""")

FILES["05-big-mark.svg"] = post("bPlugins welcome post 05 — big mark, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="#070127"/>
  {mark_at(940, 880, 22, 0.07, MARK_WHITE)}
  {lockup_at(70 + 99.7 * 2, 105, 2, WORD_WHITE)}
  {photo(770, 380, 180, "url(#gBrand)", "p05")}
  {txt(70, 500, 80, "Welcome to", "#FFFFFF", 700, 0, "start")}
  {txt(70, 600, 80, "the family!", "url(#gBrand)", 700, 0, "start")}
  {txt(70, 760, 58, NAME, "#FFFFFF", 700, 0, "start")}
  {txt(70, 815, 27, ROLE, "#8FA3D0", 600, 5, "start")}
  {txt(70, 1000, 25, "#bplugins", "#485781", 600, 6, "start")}
  <rect x="0" y="{S - 12}" width="{S}" height="12" fill="url(#gBrand)"/>""")

# ---------------------------------------------------------- light variants
PASTEL = """
    <linearGradient id="gPastel" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#E8F1FE"/><stop offset="0.55" stop-color="#EFEAFE"/>
      <stop offset="1" stop-color="#FFF0E2"/>
    </linearGradient>
"""
GRADS += PASTEL

FILES["06-airy-white.svg"] = post("bPlugins welcome post 06 — airy white, 1080x1080", f"""
  <circle cx="60" cy="120" r="300" fill="#E3EEFE"/>
  <circle cx="1020" cy="960" r="280" fill="#FFF1E3"/>
  <rect width="{S}" height="{S}" fill="#FFFFFF" opacity="0"/>
  <rect width="{S}" height="{S}" fill="none"/>
  {lockup_at(540, 105, 2.2)}
  {txt(540, 268, 58, "Welcome to the", "#070127")}
  {txt(540, 352, 74, "bPlugins family!", "url(#gBrand)")}
  {photo(540, 610, 170, "#BFD5FB", "p06")}
  {txt(540, 890, 56, NAME, "#070127")}
  {txt(540, 940, 27, ROLE, "#485781", 600, 5)}
  {txt(540, 1020, 25, "#bplugins", "#8FA3D0", 600, 6)}""").replace(
    "<circle cx=\"60\"", "<rect width=\"1080\" height=\"1080\" fill=\"#FFFFFF\"/><circle cx=\"60\"")

FILES["07-paper-card.svg"] = post("bPlugins welcome post 07 — paper card, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="#F3F7FE"/>
  <rect x="140" y="170" width="800" height="740" rx="48" fill="#FFFFFF"
        stroke="#E2EAF8" stroke-width="3"/>
  {lockup_at(540, 275, 2.1)}
  {photo(540, 500, 145, "#D5E3FA", "p07")}
  {txt(540, 745, 54, NAME, "#070127")}
  {txt(540, 792, 26, ROLE, "#485781", 600, 5)}
  {txt(540, 862, 30, "Welcome to the bPlugins family!", "#146EF5", 700)}
  {txt(540, 1000, 24, "bplugins.com", "#8FA3D0", 600, 6)}""")

FILES["08-pastel-gradient.svg"] = post("bPlugins welcome post 08 — pastel gradient, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="url(#gPastel)"/>
  {lockup_at(540, 105, 2.2)}
  <rect x="390" y="180" width="300" height="46" rx="23" fill="#FFFFFF"/>
  {txt(540, 210, 20, "NEW TEAM MEMBER", "#485781", 600, 4)}
  {txt(540, 330, 64, "Welcome to the family!", "#070127")}
  {photo(540, 585, 165, "#FFFFFF", "p08")}
  {txt(540, 860, 56, NAME, "#070127")}
  {txt(540, 910, 27, ROLE, "#485781", 600, 5)}
  {txt(540, 1010, 25, "#bplugins", "#8FA3D0", 600, 6)}""")

TINTS = ["#E3EEFE", "#FFF1E3", "#EFEAFE", "#E7F8EE", "#FEEBF1"]
confetti = "\n  ".join(
    f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{TINTS[i % 5]}" '
    f'transform="rotate({rot} {x + s / 2} {y + s / 2})"/>'
    for i, (x, y, s, rot) in enumerate([
        (80, 130, 70, 12), (930, 100, 60, -10), (110, 890, 56, 8), (940, 880, 66, -8),
        (200, 470, 44, 14), (860, 500, 48, -12), (520, 90, 40, 8), (60, 640, 40, -6),
    ]))
FILES["09-tint-confetti.svg"] = post("bPlugins welcome post 09 — tint confetti, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="#FFFFFF"/>
  {confetti}
  {lockup_at(540, 105, 2.2)}
  {txt(540, 268, 58, "Welcome to the", "#070127")}
  {txt(540, 350, 70, "bPlugins family!", "#070127")}
  {photo(540, 600, 165, "#D8CEFC", "p09")}
  {txt(540, 880, 56, NAME, "#070127")}
  {txt(540, 930, 27, ROLE, "#485781", 600, 5)}
  <rect x="480" y="965" width="120" height="8" rx="4" fill="url(#gBrand)"/>
  {txt(540, 1030, 24, "#bplugins", "#8FA3D0", 600, 6)}""")

FILES["10-soft-arch.svg"] = post("bPlugins welcome post 10 — soft arch, 1080x1080", f"""
  <rect width="{S}" height="{S}" fill="#FBFCFF"/>
  <circle cx="540" cy="620" r="330" fill="#E9F0FD"/>
  <circle cx="540" cy="620" r="395" fill="none" stroke="#F0E6D8" stroke-width="3"/>
  {lockup_at(540, 105, 2.1)}
  {txt(540, 280, 62, "Welcome to the family!", "#070127")}
  {photo(540, 580, 165, "#FFFFFF", "p10")}
  {txt(540, 870, 56, NAME, "#070127")}
  {txt(540, 920, 27, ROLE, "#485781", 600, 5)}
  {mark_at(540, 1010, 1.8)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote social_welcome/{name}")
print("done, all valid XML")
