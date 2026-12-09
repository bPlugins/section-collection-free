#!/usr/bin/env python3
"""Placard walls — five 10.5 x 8.5 ft walls windowing vectors from placard_design.svg."""
import re, os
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

REG = {
    "p_pdfposter": (112, 125, 525, 240), "p_audio_st": (140, 255, 472, 388),
    "p_wewp": (1072, 132, 1514, 375), "p_welovebp_st": (572, 152, 988, 392),
    "p_mark": (1515, 142, 1768, 378), "p_welove_h": (108, 452, 508, 575),
    "p_bplugins_st": (612, 445, 883, 588), "p_3dviewer_h": (908, 477, 1245, 568),
    "p_bblocks_st": (1372, 413, 1632, 618), "p_voice_st": (137, 627, 518, 812),
    "p_video_h": (582, 672, 1133, 818), "p_apb_st": (1212, 642, 1763, 822),
    "p_doc_st": (315, 888, 763, 1058), "p_apb_h": (792, 922, 1135, 1032),
    "p_chtml_h": (1185, 912, 1715, 1025), "p_wpmark": (38, 1024, 298, 1262),
    "pi_pdf": (115, 126, 228, 240), "pi_audio": (265, 256, 352, 344),
    "pi_3dv": (892, 468, 1014, 588), "pi_bblocks": (1427, 414, 1573, 553),
    "pi_voice": (263, 624, 386, 750), "pi_video": (583, 670, 730, 819),
    "pi_apb": (1408, 638, 1552, 771), "pi_doc": (474, 886, 598, 1014),
    "pi_chtml": (1188, 915, 1300, 1026), "pi_heart": (732, 219, 848, 309),
}
PT = {k: tuple(v * F for v in r) for k, r in REG.items()}
CLIPS = "".join(
    f'<clipPath id="pc_{n}"><rect x="{x1:.1f}" y="{y1:.1f}" width="{x2 - x1:.1f}" '
    f'height="{y2 - y1:.1f}"/></clipPath>' for n, (x1, y1, x2, y2) in PT.items())

def place(name, cx, cy, max_w, max_h, rot=0, op=1):
    x1, y1, x2, y2 = PT[name]
    rw, rh = x2 - x1, y2 - y1
    k = min(max_w / rw, max_h / rh)
    pre = f'rotate({rot} {cx} {cy}) ' if rot else ""
    opa = f' opacity="{op}"' if op != 1 else ""
    return (f'<g{opa} transform="{pre}translate({cx - k * (x1 + x2) / 2:.1f} '
            f'{cy - k * (y1 + y2) / 2:.1f}) scale({k:.4f})">'
            f'<g clip-path="url(#pc_{name})"><use href="#placard"/></g></g>')

def kit_lockup(cx, cy, s):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{KMARK}{KWORD_WHITE}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle"):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def wall(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="126in" height="102in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n  <defs>\n'
            f'    <linearGradient id="gBrandP" x1="0" y1="0" x2="1" y2="0">\n'
            f'      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>\n'
            f'      <stop offset="1" stop-color="#FF7A00"/>\n    </linearGradient>\n'
            f'    {CLIPS}\n    <g id="placard">{inner}</g>\n  </defs>\n{body}\n</svg>\n')

FILES = {}

# ---------------------------------------------------- 01 hearts
hearts = "".join(place("pi_heart", cx, cy, s, s, rot, op) for cx, cy, s, rot, op in [
    (1200, 1300, 700, -10, 1), (11200, 1100, 600, 8, 1), (3600, 900, 420, 6, .25),
    (8600, 1400, 460, -8, .25), (900, 7600, 500, 8, .3), (11600, 7200, 620, -6, 1),
    (2200, 9000, 400, -8, .25), (9800, 8900, 440, 10, .3), (6300, 1000, 380, 0, .2),
])
FILES["placard_svg-01-hearts.svg"] = wall("bPlugins placard wall 01 — hearts, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#FBFCFF"/>
  {hearts}
  {place("p_welovebp_st", 2300, 4500, 2900, 2900)}
  {place("p_wewp", 6300, 4400, 4700, 3400)}
  {place("p_welove_h", 10250, 4500, 3600, 1500)}
  {txt(6300, 8600, 260, "#bplugins · bplugins.com", "#485781", 600, 30)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandP)"/>""")

# ---------------------------------------------------- 02 icon rain
ICONS = ["pi_pdf", "pi_audio", "pi_3dv", "pi_bblocks", "pi_voice",
         "pi_video", "pi_apb", "pi_doc", "pi_chtml"]
rain = []
OPS = [1, .35, .7]
k = 0
for c, colx in enumerate((900, 2900, 4900, 6900, 8900, 10900)):
    for r_i in range(3):
        cy = 1000 + r_i * 3300 + (c % 3) * 700
        s = (700, 560, 820)[(c + r_i) % 3]
        rain.append(place(ICONS[k % 9], colx, cy, s, s, (-8, 6, 10)[(c + r_i) % 3], OPS[(c + r_i) % 3]))
        k += 1
FILES["placard_svg-02-icon-rain.svg"] = wall("bPlugins placard wall 02 — icon rain, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  {"".join(rain)}
  {kit_lockup(6300, 9100, 7)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandP)"/>""")

# ---------------------------------------------------- 03 tint badges
TINTS = ["#E3EEFE", "#FFF1E3", "#EFEAFE", "#E7F8EE", "#FEEBF1"]
BADGES = [(1800, 1800, 850), (4700, 1250, 720), (7700, 1500, 880), (10500, 1750, 780),
          (1500, 4900, 780), (10900, 4950, 820), (2600, 8000, 880), (5400, 8400, 720),
          (8400, 8100, 840)]
badges = []
for i, (cx, cy, r) in enumerate(BADGES):
    badges.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{TINTS[i % 5]}"/>')
    badges.append(place(ICONS[i], cx, cy, r * 1.05, r * 1.05))
FILES["placard_svg-03-tint-badges.svg"] = wall("bPlugins placard wall 03 — tint badges, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  {"".join(badges)}
  <circle cx="6300" cy="4800" r="1250" fill="#FFFFFF" stroke="#DCE4F5" stroke-width="8"/>
  {place("p_mark", 6300, 4800, 1500, 1500)}
  {txt(6300, 9500, 240, "bplugins.com", "#485781", 600, 40)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandP)"/>""")

# ---------------------------------------------------- 04 marquee bands
BANDS = [
    ("#FFFFFF", "lockup", "p_pdfposter"), ("#E3EEFE", "icons", ("pi_video",)),
    ("#FFFFFF", "lockup", "p_3dviewer_h"), ("#FFF1E3", "icons", ("pi_audio", "pi_doc")),
    ("#FFFFFF", "lockup", "p_apb_h"), ("#F1EDFE", "icons", ("pi_chtml", "pi_voice")),
]
bands = []
for b, (color, kind, what) in enumerate(BANDS):
    y0 = b * 1700
    bands.append(f'<rect x="0" y="{y0}" width="{W}" height="1700" fill="{color}"/>')
    if kind == "lockup":
        for cx in (2100, 6300, 10500):
            bands.append(place(what, cx, y0 + 850, 3300, 750))
    else:
        for j, cx in enumerate((1260, 3780, 6300, 8820, 11340)):
            bands.append(place(what[j % len(what)], cx, y0 + 850, 820, 820))
FILES["placard_svg-04-marquee.svg"] = wall("bPlugins placard wall 04 — marquee bands, 10.5ft x 8.5ft",
                                           "\n  " + "\n  ".join(bands))

# ---------------------------------------------------- 05 supergraphic
stack = "".join(place(n, 9200, 1500 + i * 1700, 4200, 1000)
                for i, n in enumerate(("p_pdfposter", "p_3dviewer_h", "p_video_h",
                                       "p_apb_h", "p_chtml_h")))
FILES["placard_svg-05-supergraphic.svg"] = wall("bPlugins placard wall 05 — supergraphic, 10.5ft x 8.5ft", f"""
  <rect width="{W}" height="{H}" fill="#FFFFFF"/>
  {place("p_mark", 2100, 5100, 99999, 8800)}
  {stack}
  {txt(9200, 9500, 240, "bplugins.com", "#485781", 600, 40)}
  <rect x="0" y="{H - 90}" width="{W}" height="90" fill="url(#gBrandP)"/>""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote wallpaper/{name} ({len(content) / 1024:.0f} KB)")
print("done, all valid XML")
