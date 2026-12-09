#!/usr/bin/env python3
"""Product-family walls 11-16 — 10.5 x 8.5 ft, all art windowed from placard_design.svg.
Supersedes generate_wall11.py / generate_walls12to16.py (which used the heavier EPS sheet)."""
import re, os, math
import xml.dom.minidom

SRC = "/Users/hayat/Studio/bplugins-v2/design_system/placard_design.svg"
SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/wallpaper"
W, H = 12600, 10200
F = 5944 / 1800.0
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"

inner = open(SRC).read().split(">", 1)[1].rsplit("</svg>", 1)[0]
inner = inner.replace('<rect width="5944" height="4331" fill="white"/>', "", 1)

logo_src = open(SRC_LOGO).read()
lpaths = re.findall(r"<path[^>]*/>", logo_src)
KMARK = "".join(lpaths[:2])
KWORD_WHITE = "".join(lpaths[2:]).replace("#101828", "#FFFFFF")
KWORD_DARK = "".join(lpaths[2:])

REG = {
    "p_pdfposter": (112, 125, 525, 240), "p_audio_st": (140, 255, 472, 388),
    "p_wewp": (1072, 132, 1514, 375), "p_welovebp_st": (572, 152, 988, 392),
    "p_mark": (1515, 142, 1768, 378), "p_welove_h": (108, 452, 508, 575),
    "p_bplugins_st": (612, 445, 883, 588), "p_3dviewer_h": (908, 477, 1245, 568),
    "p_bblocks_st": (1372, 413, 1632, 618), "p_voice_st": (137, 627, 518, 812),
    "p_video_h": (582, 672, 1133, 818), "p_doc_st": (315, 888, 763, 1058),
    "p_apb_h": (792, 922, 1135, 1032), "p_chtml_h": (1185, 912, 1715, 1025),
    "p_wpmark": (38, 1024, 298, 1262),
    "pi_pdf": (115, 126, 228, 240), "pi_audio": (265, 256, 352, 344),
    "pi_3dv": (892, 468, 1014, 588), "pi_bblocks": (1427, 414, 1573, 553),
    "pi_voice": (263, 624, 386, 750), "pi_video": (583, 670, 730, 819),
    "pi_apb": (1408, 638, 1552, 771), "pi_doc": (474, 886, 598, 1014),
    "pi_chtml": (1188, 915, 1300, 1026),
}
PT = {k: tuple(v * F for v in r) for k, r in REG.items()}
PRODUCTS = ["p_3dviewer_h", "p_pdfposter", "p_video_h", "p_audio_st", "p_doc_st",
            "p_bblocks_st", "p_apb_h", "p_chtml_h", "p_voice_st", "p_bplugins_st"]
ICONS = ["pi_3dv", "pi_pdf", "pi_video", "pi_audio", "pi_doc",
         "pi_bblocks", "pi_apb", "pi_chtml", "pi_voice"]
TINTS = ["#E3EEFE", "#FFF1E3", "#EFEAFE", "#E7F8EE", "#FEEBF1"]

CLIPS = "".join(
    f'<clipPath id="pw_{n}"><rect x="{x1:.1f}" y="{y1:.1f}" width="{x2 - x1:.1f}" '
    f'height="{y2 - y1:.1f}"/></clipPath>' for n, (x1, y1, x2, y2) in PT.items())

def place(name, cx, cy, max_w, max_h, rot=0, op=1):
    x1, y1, x2, y2 = PT[name]
    rw, rh = x2 - x1, y2 - y1
    k = min(max_w / rw, max_h / rh)
    pre = f'rotate({rot} {cx} {cy}) ' if rot else ""
    opa = f' opacity="{op}"' if op != 1 else ""
    return (f'<g{opa} transform="{pre}translate({cx - k * (x1 + x2) / 2:.1f} '
            f'{cy - k * (y1 + y2) / 2:.1f}) scale({k:.4f})">'
            f'<g clip-path="url(#pw_{name})"><use href="#placard"/></g></g>')

def kit_lockup(cx, cy, s, word):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{KMARK}{word}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle"):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, tint, rot):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" '
            f'fill="{tint}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def wall(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="126in" height="102in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n  <defs>\n'
            f'    <linearGradient id="gBrandW" x1="0" y1="0" x2="1" y2="0">\n'
            f'      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>\n'
            f'      <stop offset="1" stop-color="#FF7A00"/>\n    </linearGradient>\n'
            f'    <radialGradient id="glowW"><stop offset="0" stop-color="#146EF5" stop-opacity="0.18"/>'
            f'<stop offset="1" stop-color="#146EF5" stop-opacity="0"/></radialGradient>\n'
            f'    {CLIPS}\n    <g id="placard">{inner}</g>\n  </defs>\n{body}\n</svg>\n')

FILES = {}

# ------------------------------------------------ 11 product family (light)
tiles11, logos11 = [], []
for i, name in enumerate(PRODUCTS):
    col, row = i % 5, i // 5
    tx, ty = 300 + col * 2450, 2150 + row * 1650
    tiles11.append(f'<rect x="{tx}" y="{ty}" width="2200" height="1400" rx="160" '
                   f'fill="#FFFFFF" stroke="#DCE4F5" stroke-width="5"/>')
    logos11.append(place(name, tx + 1100, ty + 700, 1800, 1000))
conf11 = "".join(blk(*a) for a in [(500, 700, 300, "#E3EEFE", -8), (11800, 500, 260, "#FFF1E3", 10),
                                   (700, 9200, 280, "#EFEAFE", 8), (11700, 9100, 300, "#E7F8EE", -10),
                                   (11950, 3300, 200, "#FEEBF1", 12), (350, 4900, 220, "#FFF1E3", -6)])
FILES["11-product-family.svg"] = wall("bPlugins product family wall — 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  {conf11}
  {"".join(tiles11)}
  <rect x="5350" y="8450" width="1900" height="800" rx="400" fill="#FFFFFF"
        stroke="#DCE4F5" stroke-width="5"/>
  {"".join(logos11)}
  {place("p_welove_h", 6300, 1050, 4400, 1400)}
  {place("p_welovebp_st", 3050, 6800, 2600, 2000)}
  {place("p_bplugins_st", 6300, 6800, 2100, 2100)}
  {place("p_wewp", 9550, 6800, 2600, 2000)}
  {place("p_wpmark", 6300, 8850, 620, 620)}
  {txt(6300, 9750, 200, "#bplugins · bplugins.com", "#485781", 600, 25)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandW)"/>""")

# ------------------------------------------------ 12 product cards on navy
cards12, logos12 = [], []
for i, name in enumerate(PRODUCTS):
    col, row = i % 5, i // 5
    tx, ty = 300 + col * 2450, 2500 + row * 1900
    cards12.append(f'<rect x="{tx}" y="{ty}" width="2200" height="1500" rx="180" fill="#FFFFFF"/>')
    logos12.append(place(name, tx + 1100, ty + 750, 1800, 1050))
FILES["12-product-cards-dark.svg"] = wall("bPlugins wall 12 — product cards dark, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="6300" cy="3800" r="5200" fill="url(#glowW)"/>
  {kit_lockup(6300, 950, 9, KWORD_WHITE)}
  {txt(6300, 1750, 260, "BUILDING BLOCKS FOR THE WEB", "#8FA3D0", 600, 60)}
  {"".join(cards12)}{"".join(logos12)}
  <rect x="4700" y="6900" width="3200" height="1300" rx="300" fill="#FFFFFF"/>
  {place("p_wewp", 6300, 7550, 2600, 1000)}
  {txt(6300, 9200, 260, "#bplugins · bplugins.com", "#8FA3D0", 600, 30)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandW)"/>""")

# ------------------------------------------------ 13 icon constellation
CONST = [(1500, 1400, 1000, -8), (4200, 950, 820, 6), (7000, 1250, 900, -5),
         (9800, 950, 1050, 8), (11350, 2700, 820, -6), (1250, 3900, 860, 5),
         (11300, 5100, 900, -8), (1750, 6700, 920, 7), (10600, 7400, 1000, -5)]
const = "".join(place(ICONS[i], cx, cy, s, s, rot) for i, (cx, cy, s, rot) in enumerate(CONST))
stars13 = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" opacity="{o}"/>' for x, y, r, o in
                  [(3000, 2600, 16, .2), (5600, 700, 20, .25), (8600, 2400, 16, .18),
                   (11800, 900, 16, .2), (700, 5400, 16, .16), (3200, 7600, 18, .2),
                   (8200, 8400, 16, .18), (11900, 8700, 18, .2), (6300, 7900, 14, .14)])
FILES["13-icon-constellation.svg"] = wall("bPlugins wall 13 — icon constellation, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="6300" cy="4700" r="5200" fill="url(#glowW)"/>
  {stars13}{const}
  {kit_lockup(6300, 4500, 10, KWORD_WHITE)}
  {txt(6300, 5450, 280, "ONE FAMILY OF BLOCKS", "#8FA3D0", 600, 80)}
  {txt(6300, 9300, 240, "bplugins.com", "#485781", 600, 40)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandW)"/>""")

# ------------------------------------------------ 14 lineup light
rows14 = []
for i, name in enumerate(PRODUCTS):
    col, row = i % 2, i // 2
    cx = 3350 if col == 0 else 9250
    cy = 3300 + row * 1350
    rows14.append(place(name, cx, cy, 4600, 880))
conf14 = "".join(blk(*a) for a in [(11700, 700, 300, "#E3EEFE", 10), (500, 9100, 280, "#FFF1E3", -8),
                                   (11800, 9000, 260, "#EFEAFE", 8), (400, 700, 260, "#E7F8EE", -10)])
FILES["14-lineup-light.svg"] = wall("bPlugins wall 14 — the lineup, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  {conf14}
  {kit_lockup(700 + 99.7 * 6, 700, 6, KWORD_DARK)}
  {txt(700, 1900, 500, "The lineup.", "#070127", 700, 0, "start")}
  {txt(700, 2350, 230, "Ten blocks and counting · bplugins.com", "#485781", 500, 20, "start")}
  {"".join(rows14)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandW)"/>""")

# ------------------------------------------------ 15 ecosystem orbit
HUBX, HUBY, ORBIT = 6300, 4900, 3300
spokes, tiles15 = [], []
for i, ang in enumerate(range(-90, 270, 40)):
    a = math.radians(ang)
    cx, cy = HUBX + ORBIT * math.cos(a), HUBY + ORBIT * math.sin(a)
    spokes.append(f'<line x1="{HUBX}" y1="{HUBY}" x2="{cx:.0f}" y2="{cy:.0f}" '
                  f'stroke="#262055" stroke-width="14"/>')
    tiles15.append(f'<rect x="{cx - 475:.0f}" y="{cy - 475:.0f}" width="950" height="950" '
                   f'rx="210" fill="#FFFFFF"/>')
    tiles15.append(place(ICONS[i], cx, cy, 640, 640))
FILES["15-ecosystem-orbit.svg"] = wall("bPlugins wall 15 — ecosystem orbit, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="{HUBX}" cy="{HUBY}" r="{ORBIT}" fill="none" stroke="#262055" stroke-width="14"/>
  {"".join(spokes)}
  <circle cx="{HUBX}" cy="{HUBY}" r="1250" fill="#FFFFFF"/>
  {place("p_mark", HUBX, HUBY - 200, 1150, 1150)}
  {txt(HUBX, 5750, 210, "the bPlugins ecosystem", "#485781", 600, 20)}
  {"".join(tiles15)}
  {txt(HUBX, 9500, 240, "bplugins.com", "#8FA3D0", 600, 40)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandW)"/>""")

# ------------------------------------------------ 16 icon mosaic
CELL_W, CELL_H = 2100, 2040
mosaic, k = [], 0
ICON_CYCLE = ICONS + ["PMARK"]
for j in range(5):
    for i in range(6):
        x, y = i * CELL_W, j * CELL_H
        if (i + j) % 2 == 0:
            mosaic.append(f'<rect x="{x}" y="{y}" width="{CELL_W}" height="{CELL_H}" fill="#FFFFFF"/>')
            item = ICON_CYCLE[k % len(ICON_CYCLE)]
            if item == "PMARK":
                mosaic.append(place("p_mark", x + CELL_W / 2, y + CELL_H / 2, 950, 950))
            else:
                mosaic.append(place(item, x + CELL_W / 2, y + CELL_H / 2, 900, 900))
            k += 1
        elif (i, j) == (3, 2):
            mosaic.append(f'<rect x="{x}" y="{y}" width="{CELL_W}" height="{CELL_H}" fill="#070127"/>')
            mosaic.append(txt(x + CELL_W / 2, y + CELL_H / 2 + 70, 220, "#bplugins", "#FFFFFF", 700, 10))
        else:
            tint = TINTS[(i + 2 * j) % 5]
            mosaic.append(f'<rect x="{x}" y="{y}" width="{CELL_W}" height="{CELL_H}" fill="{tint}"/>')
FILES["16-icon-mosaic.svg"] = wall("bPlugins wall 16 — icon mosaic, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {"".join(mosaic)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote wallpaper/{name} ({len(content) / 1024:.0f} KB)")
print("done, all valid XML")
