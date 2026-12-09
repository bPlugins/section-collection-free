#!/usr/bin/env python3
"""bPlugins merch designs — mugs, envelopes, t-shirts, swag bags. Print-ready SVG."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ROOT = "/Users/hayat/Studio/bplugins-v2/material_design"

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

GRADS = """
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
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
"""

def lockup_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{word}</g>'

def mark_at(cx, cy, s, opacity=1, white=False, mono=False):
    m = MARK_MONO if mono else (MARK_WHITE if white else MARK)
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})" '
            f'opacity="{opacity}">{m}</g>')

def word_at(cx, cy, s, word=WORD_DARK):
    return f'<g transform="translate({cx - 125.5 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{word}</g>'

def block(x, y, s, fill, op, rot):
    r = round(s * 0.24)
    cx, cy = x + s / 2, y + s / 2
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{r}" fill="{fill}" '
            f'opacity="{op}" transform="rotate({rot} {cx} {cy})"/>')

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle", op=1, font=FONT):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" '
            f'fill="{fill}" opacity="{op}">{content}</text>')

def motif_pattern(pid, scale):
    tile = f"""
    <pattern id="{pid}" width="2100" height="2100" patternUnits="userSpaceOnUse"
             patternTransform="rotate(-5) scale({scale})">
      <g transform="translate(160 140) rotate(-6) scale(8)" opacity="0.14">%MARK%</g>
      <g transform="translate(1250 300) rotate(8 145 145)" stroke="#146EF5" stroke-width="16"
         fill="none" opacity="0.16">
        <rect width="130" height="130" rx="28"/><rect x="160" width="130" height="130" rx="28"/>
        <rect y="160" width="130" height="130" rx="28"/><rect x="160" y="160" width="130" height="130" rx="28"/>
      </g>
      <text x="640" y="1250" font-family="Menlo, Consolas, monospace" font-size="320"
            fill="#485781" opacity="0.14" transform="rotate(-6 640 1250)">%BRACES%</text>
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
      <circle cx="1050" cy="680" r="12" fill="#146EF5" opacity="0.16"/>
      <circle cx="180" cy="1170" r="12" fill="#FF7A00" opacity="0.16"/>
      <circle cx="1980" cy="1950" r="12" fill="#146EF5" opacity="0.16"/>
    </pattern>"""
    return tile.replace("%MARK%", MARK).replace("%BRACES%", "{ }")

def svg(w_in, h_in, vw, vh, title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w_in}in" height="{h_in}in" '
            f'viewBox="0 0 {vw} {vh}">\n  <title>{title}</title>\n'
            f'  <defs>{GRADS}</defs>\n{body}\n</svg>\n')

FILES = {}

# ============================================================= MUGS 900x375
MW, MH = 900, 375

FILES["mug/01-classic-white.svg"] = svg(9, 3.75, MW, MH, "bPlugins mug 01 — classic white, 11oz wrap", f"""
  <rect width="{MW}" height="{MH}" fill="#FFFFFF"/>
  {lockup_at(225, 165, 1.3)}
  {lockup_at(675, 165, 1.3)}
  <rect x="165" y="230" width="120" height="8" rx="4" fill="url(#gBrand)"/>
  <rect x="615" y="230" width="120" height="8" rx="4" fill="url(#gBrand)"/>""")

FILES["mug/02-navy.svg"] = svg(9, 3.75, MW, MH, "bPlugins mug 02 — navy, 11oz wrap", f"""
  <rect width="{MW}" height="{MH}" fill="#070127"/>
  {lockup_at(225, 165, 1.3, WORD_WHITE)}
  {lockup_at(675, 165, 1.3, WORD_WHITE)}
  {block(30, 30, 40, "url(#gOrange)", .85, -10)}
  {block(828, 25, 45, "url(#gBlue)", .85, 8)}
  {block(60, 295, 32, "url(#gViolet)", .6, 12)}
  {block(805, 292, 38, "url(#gGreen)", .7, -8)}
  <circle cx="450" cy="70" r="4" fill="#FFFFFF" opacity="0.3"/>
  <circle cx="415" cy="300" r="3" fill="#FFFFFF" opacity="0.25"/>
  <rect x="0" y="361" width="{MW}" height="14" fill="url(#gBrand)"/>""")

FILES["mug/03-icon-field.svg"] = svg(9, 3.75, MW, MH, "bPlugins mug 03 — icon field, 11oz wrap", f"""
  <defs>{motif_pattern("mugMotifs", 0.22)}</defs>
  <rect width="{MW}" height="{MH}" fill="#F6F9FF"/>
  <rect width="{MW}" height="{MH}" fill="url(#mugMotifs)"/>
  <rect x="75" y="120" width="300" height="90" rx="45" fill="#FFFFFF" stroke="#DCE4F5" stroke-width="2"/>
  <rect x="525" y="120" width="300" height="90" rx="45" fill="#FFFFFF" stroke="#DCE4F5" stroke-width="2"/>
  {lockup_at(225, 165, 1.2)}
  {lockup_at(675, 165, 1.2)}""")

repeat_rows = []
for i, cy in enumerate((75, 187, 300)):
    for k in range(0, 3):
        a, b = 130 + k * 340, 300 + k * 340
        if i % 2 == 0:
            repeat_rows.append(lockup_at(a, cy, 0.9))
            repeat_rows.append(mark_at(b, cy, 1.1))
        else:
            repeat_rows.append(mark_at(a, cy, 1.1))
            repeat_rows.append(txt(b, cy + 9, 26, "#bplugins", "#485781", 700, 1))
FILES["mug/04-step-repeat.svg"] = svg(9, 3.75, MW, MH, "bPlugins mug 04 — step and repeat, 11oz wrap", f"""
  <rect width="{MW}" height="{MH}" fill="#FFFFFF"/>
  {"".join(repeat_rows)}
  <rect x="0" y="0" width="{MW}" height="8" fill="url(#gBrand)"/>
  <rect x="0" y="367" width="{MW}" height="8" fill="url(#gBrand)"/>""")

FILES["mug/05-big-mark.svg"] = svg(9, 3.75, MW, MH, "bPlugins mug 05 — big mark, 11oz wrap", f"""
  <rect width="{MW}" height="{MH}" fill="#FFFFFF"/>
  {mark_at(60, 187, 6.5)}
  {block(320, 55, 34, "url(#gOrange)", .85, 12)}
  {block(298, 278, 26, "url(#gBlue)", .7, -8)}
  {lockup_at(650, 160, 1.2)}
  {txt(650, 240, 22, "CRAFTING POWERFUL PLUGINS", "#485781", 600, 4)}""")

# ======================================================== ENVELOPES 950x412.5
EW, EH = 950, 412.5

FILES["envelope/01-classic.svg"] = svg(9.5, 4.125, EW, EH, "bPlugins envelope 01 — classic, #10", f"""
  <rect width="{EW}" height="{EH}" fill="#FFFFFF"/>
  <g transform="translate(40 35) scale(0.75)">{MARK}{WORD_DARK}</g>
  {txt(40, 92, 14, "bplugins.com", "#485781", 500, 1, "start", .8)}
  <rect x="0" y="402" width="{EW}" height="10.5" fill="url(#gBrand)"/>""")

FILES["envelope/02-watermark.svg"] = svg(9.5, 4.125, EW, EH, "bPlugins envelope 02 — watermark, #10", f"""
  <rect width="{EW}" height="{EH}" fill="#FFFFFF"/>
  {mark_at(800, 210, 9, 0.06)}
  <rect x="14" y="14" width="922" height="384" rx="16" fill="none" stroke="#DCE4F5" stroke-width="2"/>
  <g transform="translate(40 35) scale(0.75)">{MARK}{WORD_DARK}</g>
  {txt(40, 92, 14, "bplugins.com", "#485781", 500, 1, "start", .8)}
  {block(40, 348, 22, "url(#gOrange)", .85, 12)}""")

FILES["envelope/03-navy-band.svg"] = svg(9.5, 4.125, EW, EH, "bPlugins envelope 03 — navy band, #10", f"""
  <rect width="{EW}" height="{EH}" fill="#FFFFFF"/>
  <rect width="150" height="{EH}" fill="#070127"/>
  <rect x="150" width="5" height="{EH}" fill="url(#gBrand)"/>
  {mark_at(75, 206, 2.6)}
  <g transform="translate(190 35) scale(0.75)">{MARK}{WORD_DARK}</g>
  {txt(190, 92, 14, "bplugins.com", "#485781", 500, 1, "start", .8)}""")

FILES["envelope/04-icon-strip.svg"] = svg(9.5, 4.125, EW, EH, "bPlugins envelope 04 — icon strip, #10", f"""
  <defs>{motif_pattern("envMotifs", 0.18)}</defs>
  <rect width="{EW}" height="{EH}" fill="#FFFFFF"/>
  <rect x="0" y="340" width="{EW}" height="72.5" fill="#F6F9FF"/>
  <rect x="0" y="340" width="{EW}" height="72.5" fill="url(#envMotifs)"/>
  <rect x="0" y="340" width="{EW}" height="2" fill="#DCE4F5"/>
  <g transform="translate(40 35) scale(0.75)">{MARK}{WORD_DARK}</g>
  {txt(40, 92, 14, "bplugins.com", "#485781", 500, 1, "start", .8)}""")

FILES["envelope/05-gradient-corner.svg"] = svg(9.5, 4.125, EW, EH, "bPlugins envelope 05 — gradient corner, #10", f"""
  <defs>
    <linearGradient id="gCorner" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
  </defs>
  <rect width="{EW}" height="{EH}" fill="#FFFFFF"/>
  <path d="M620 0 L950 0 L950 240 Z" fill="url(#gCorner)"/>
  {mark_at(852, 68, 2.2, 1, mono=True)}
  <g transform="translate(40 35) scale(0.75)">{MARK}{WORD_DARK}</g>
  {txt(40, 92, 14, "bplugins.com", "#485781", 500, 1, "start", .8)}""")

# ========================================================= T-SHIRTS 1200x1600
TW, TH = 1200, 1600

def shirt_bg(color):
    return (f'<!-- shirt color preview: delete this layer before printing -->\n'
            f'  <g id="shirt-preview"><rect width="{TW}" height="{TH}" fill="{color}"/></g>')

FILES["tshirt/01-core-lockup.svg"] = svg(12, 16, TW, TH, "bPlugins t-shirt 01 — core lockup (white shirt), 12x16in print", f"""
  {shirt_bg("#FFFFFF")}
  {lockup_at(600, 450, 4)}
  <rect x="470" y="620" width="260" height="16" rx="8" fill="url(#gBrand)"/>
  {txt(600, 730, 44, "POWERFUL PLUGINS FOR WORDPRESS", "#485781", 600, 8)}""")

FILES["tshirt/02-night-build.svg"] = svg(12, 16, TW, TH, "bPlugins t-shirt 02 — night build (navy shirt), 12x16in print", f"""
  {shirt_bg("#070127")}
  {block(150, 120, 110, "url(#gOrange)", .9, -10)}
  {block(340, 220, 70, "url(#gViolet)", .7, 12)}
  {block(900, 140, 130, "url(#gBlue)", .9, 8)}
  {block(760, 300, 60, "url(#gGreen)", .7, -14)}
  {block(220, 1050, 80, "url(#gBlue)", .8, 10)}
  {block(880, 1000, 100, "url(#gViolet)", .8, -8)}
  {block(1010, 1180, 60, "url(#gOrange)", .7, 14)}
  {lockup_at(600, 520, 4.25, WORD_WHITE)}
  <rect x="470" y="700" width="260" height="16" rx="8" fill="url(#gBrand)"/>
  {txt(600, 810, 46, "BUILDING BLOCKS FOR THE WEB", "#C7D2F0", 600, 10)}""")

brace_l, brace_r = "{", "}"
FILES["tshirt/03-dev-braces.svg"] = svg(12, 16, TW, TH, "bPlugins t-shirt 03 — dev braces (black shirt), 12x16in print", f"""
  {shirt_bg("#17181C")}
  {txt(300, 1050, 780, brace_l, "#FFFFFF", 400, 0, "middle", .95, "Menlo, Consolas, monospace")}
  {txt(900, 1050, 780, brace_r, "#FFFFFF", 400, 0, "middle", .95, "Menlo, Consolas, monospace")}
  {mark_at(600, 800, 8)}
  {txt(600, 1260, 60, "#bplugins", "#FFFFFF", 600, 6, "middle", .7)}""")

FILES["tshirt/04-big-mark.svg"] = svg(12, 16, TW, TH, "bPlugins t-shirt 04 — big mark (white shirt), 12x16in print", f"""
  {shirt_bg("#FFFFFF")}
  {mark_at(600, 560, 24)}
  {word_at(600, 1120, 4.5)}""")

FILES["tshirt/05-think-build-ship.svg"] = svg(12, 16, TW, TH, "bPlugins t-shirt 05 — think build ship (navy shirt), 12x16in print", f"""
  {shirt_bg("#070127")}
  {txt(150, 500, 170, "THINK.", "#FFFFFF", 700, 4, "start")}
  {txt(150, 690, 170, "BUILD.", "#FFFFFF", 700, 4, "start")}
  {txt(150, 880, 170, "SHIP", "#FFFFFF", 700, 4, "start")}
  {mark_at(660, 838, 3.4)}
  <rect x="155" y="960" width="300" height="14" rx="7" fill="url(#gBrand)"/>
  {txt(150, 1080, 48, "#bplugins", "#8FA3D0", 600, 4, "start")}""")

# ======================================================== SWAG BAGS 1000x1200
BW, BH = 1000, 1200
NATURAL = "#EAE0CC"

def bag_bg(color):
    return (f'<!-- bag color preview: delete this layer before printing -->\n'
            f'  <g id="bag-preview"><rect width="{BW}" height="{BH}" fill="{color}"/></g>')

FILES["swag_bag/01-classic-tote.svg"] = svg(10, 12, BW, BH, "bPlugins swag bag 01 — classic tote (natural canvas), 10x12in print", f"""
  {bag_bg(NATURAL)}
  {lockup_at(500, 480, 3.5)}
  <rect x="390" y="620" width="220" height="14" rx="7" fill="url(#gBrand)"/>
  {txt(500, 710, 36, "POWERFUL PLUGINS FOR WORDPRESS", "#070127", 600, 6, "middle", .75)}""")

FILES["swag_bag/02-navy-tote.svg"] = svg(10, 12, BW, BH, "bPlugins swag bag 02 — navy tote, 10x12in print", f"""
  {bag_bg("#070127")}
  {block(120, 130, 90, "url(#gOrange)", .9, -10)}
  {block(770, 150, 110, "url(#gBlue)", .9, 8)}
  {block(280, 250, 55, "url(#gViolet)", .7, 14)}
  {block(650, 950, 85, "url(#gGreen)", .75, -8)}
  {block(180, 900, 70, "url(#gViolet)", .8, 10)}
  {lockup_at(500, 500, 3.6, WORD_WHITE)}
  <rect x="390" y="650" width="220" height="14" rx="7" fill="url(#gBrand)"/>
  {txt(500, 740, 38, "BUILDING BLOCKS FOR THE WEB", "#C7D2F0", 600, 6)}""")

FILES["swag_bag/03-icon-tote.svg"] = svg(10, 12, BW, BH, "bPlugins swag bag 03 — icon field tote (natural canvas), 10x12in print", f"""
  <defs>{motif_pattern("bagMotifs", 0.3)}</defs>
  {bag_bg(NATURAL)}
  <rect width="{BW}" height="{BH}" fill="url(#bagMotifs)"/>
  <rect x="180" y="490" width="640" height="220" rx="110" fill="#FFFFFF" stroke="#DCE4F5" stroke-width="3"/>
  {lockup_at(500, 600, 2.6)}""")

FILES["swag_bag/04-big-mark-tote.svg"] = svg(10, 12, BW, BH, "bPlugins swag bag 04 — big mark tote (natural canvas), 10x12in print", f"""
  {bag_bg(NATURAL)}
  {mark_at(500, 480, 18)}
  {txt(500, 980, 90, "#bplugins", "#070127", 700, 8)}""")

FILES["swag_bag/05-statement.svg"] = svg(10, 12, BW, BH, "bPlugins swag bag 05 — statement tote (natural canvas), 10x12in print", f"""
  {bag_bg(NATURAL)}
  {txt(110, 420, 108, "building", "#070127", 700, 2, "start")}
  {txt(110, 560, 108, "blocks", "#070127", 700, 2, "start")}
  {txt(110, 700, 108, "for the web", "#070127", 700, 2, "start")}
  {block(640, 330, 70, "url(#gBlue)", .9, 8)}
  {block(530, 470, 54, "url(#gOrange)", .9, -10)}
  {block(790, 610, 62, "url(#gViolet)", .85, 12)}
  <g transform="translate(110 918) scale(1.6)">{MARK}{WORD_DARK}</g>""")

# ------------------------------------------------------------------ write all
for rel, content in FILES.items():
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote {rel} ({len(content)/1024:.0f} KB)")
print(f"{len(FILES)} files, all valid XML")
