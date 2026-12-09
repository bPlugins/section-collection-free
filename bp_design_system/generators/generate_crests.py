#!/usr/bin/env python3
"""bPlugins award crests — one crest system, five awards. 4 x 4 in / 1200px."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/crest"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
S = 1200
CX, CY = 600, 540

def mark_at(cx, cy, s):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{MARK}</g>'

# laurel branch: pointed almond leaves in paired Vs along a bezier stem, tapering to the tip
import math

STEM = ((305, 815), (232, 700), (232, 470), (320, 295))
LEAF = "M0 0 C 8 -15 34 -20 47 -4 C 33 5 9 8 0 0 Z"

def _bez(t):
    (x0, y0), (x1, y1), (x2, y2), (x3, y3) = STEM
    mt = 1 - t
    x = mt**3 * x0 + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t**3 * x3
    y = mt**3 * y0 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t**3 * y3
    dx = 3 * mt * mt * (x1 - x0) + 6 * mt * t * (x2 - x1) + 3 * t * t * (x3 - x2)
    dy = 3 * mt * mt * (y1 - y0) + 6 * mt * t * (y2 - y1) + 3 * t * t * (y3 - y2)
    return x, y, math.degrees(math.atan2(dy, dx))

def _leaf(x, y, rot, s, accent):
    return (f'<path d="{LEAF}" fill="{accent}" '
            f'transform="translate({x:.1f} {y:.1f}) rotate({rot:.1f}) scale({s:.2f})"/>')

def laurel(accent):
    parts = [f'<path d="M {STEM[0][0]} {STEM[0][1]} C {STEM[1][0]} {STEM[1][1]} '
             f'{STEM[2][0]} {STEM[2][1]} {STEM[3][0]} {STEM[3][1]}" fill="none" '
             f'stroke="{accent}" stroke-width="8" stroke-linecap="round"/>']
    for t in (0.10, 0.26, 0.42, 0.58, 0.74, 0.88):
        x, y, ang = _bez(t)
        s = 1.12 - 0.5 * t
        parts.append(_leaf(x, y, ang + 42, s, accent))
        parts.append(_leaf(x, y, ang - 42, s, accent))
    xt, yt, angt = _bez(1.0)
    parts.append(_leaf(xt, yt, angt, 0.62, accent))
    left = "".join(parts)
    right = (f'<g transform="translate({S} 0) scale(-1 1)">{left}</g>')
    return left + right

def ribbon(accent, label):
    return (f'<polygon points="260,905 120,905 175,947 120,990 260,990" fill="{accent}"/>'
            f'<polygon points="940,905 1080,905 1025,947 1080,990 940,990" fill="{accent}"/>'
            f'<rect x="245" y="888" width="710" height="118" rx="10" fill="{accent}"/>'
            f'<text x="600" y="963" text-anchor="middle" font-family="{FONT}" font-size="52" '
            f'font-weight="700" letter-spacing="4" fill="#FFFFFF">{label}</text>')

def icon_bulb(a):
    return (f'<circle cx="600" cy="500" r="115" fill="none" stroke="{a}" stroke-width="26"/>'
            f'<path d="M545 610 C 555 570 645 570 655 610" fill="none" stroke="{a}" stroke-width="20"/>'
            f'<rect x="552" y="628" width="96" height="24" rx="12" fill="{a}"/>'
            f'<rect x="564" y="664" width="72" height="22" rx="11" fill="{a}"/>'
            f'<path d="M600 330 L600 292 M710 375 L738 348 M490 375 L462 348 M745 490 L783 490 M455 490 L417 490" '
            f'stroke="{a}" stroke-width="20" stroke-linecap="round"/>')

def icon_bug(a):
    return (f'<ellipse cx="600" cy="560" rx="95" ry="125" fill="none" stroke="{a}" stroke-width="24"/>'
            f'<circle cx="600" cy="405" r="52" fill="none" stroke="{a}" stroke-width="24"/>'
            f'<path d="M600 435 L600 685 M570 372 L540 330 M630 372 L660 330" stroke="{a}" '
            f'stroke-width="18" stroke-linecap="round"/>'
            f'<path d="M505 500 L440 470 M502 570 L432 570 M515 640 L450 680 '
            f'M695 500 L760 470 M698 570 L768 570 M685 640 L750 680" '
            f'stroke="{a}" stroke-width="18" stroke-linecap="round"/>')

def icon_rocket(a):
    return (f'<path d="M600 335 C 685 415 700 545 662 655 L538 655 C 500 545 515 415 600 335 Z" '
            f'fill="none" stroke="{a}" stroke-width="24" stroke-linejoin="round"/>'
            f'<circle cx="600" cy="495" r="42" fill="none" stroke="{a}" stroke-width="20"/>'
            f'<path d="M538 590 L472 675 L538 655 M662 590 L728 675 L662 655" fill="none" '
            f'stroke="{a}" stroke-width="20" stroke-linejoin="round"/>'
            f'<path d="M570 690 L570 720 M600 695 L600 740 M630 690 L630 720" stroke="{a}" '
            f'stroke-width="18" stroke-linecap="round"/>')

def icon_headset(a):
    return (f'<path d="M462 585 L462 520 C 462 385 738 385 738 520 L738 585" fill="none" '
            f'stroke="{a}" stroke-width="26" stroke-linecap="round"/>'
            f'<rect x="438" y="555" width="58" height="120" rx="29" fill="{a}"/>'
            f'<rect x="704" y="555" width="58" height="120" rx="29" fill="{a}"/>'
            f'<path d="M733 675 C 733 715 660 722 622 722" fill="none" stroke="{a}" '
            f'stroke-width="20" stroke-linecap="round"/>'
            f'<circle cx="602" cy="722" r="20" fill="{a}"/>')

AWARDS = [
    ("01-best-idea.svg", "BEST IDEA PROVIDER", "#FF7A00", "#FFF3E6", icon_bulb),
    ("02-bug-hunter.svg", "BUG HUNTER", "#0B8E41", "#E9F9EF", icon_bug),
    ("03-top-shipper.svg", "TOP SHIPPER", "#146EF5", "#EFF4FE", icon_rocket),
    ("04-customer-hero.svg", "CUSTOMER HERO", "#F64C7F", "#FEEFF4", icon_headset),
    ("05-team-player.svg", "TEAM PLAYER", "#856BFE", "#F1EDFE", None),
]

for fname, label, accent, tint, icon in AWARDS:
    center = icon(accent) if icon else mark_at(600, 530, 9)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="4in" height="4in" viewBox="0 0 {S} {S}">
  <title>bPlugins award crest — {label.title()}</title>
  <rect width="{S}" height="{S}" fill="#FFFFFF" fill-opacity="0"/>
  {laurel(accent)}
  <circle cx="{CX}" cy="{CY}" r="310" fill="#FFFFFF" stroke="{accent}" stroke-width="20"/>
  <circle cx="{CX}" cy="{CY}" r="286" fill="none" stroke="{accent}" stroke-width="4"
          stroke-dasharray="4 14" stroke-linecap="round" opacity="0.6"/>
  <circle cx="{CX}" cy="{CY}" r="262" fill="{tint}"/>
  {center}
  {ribbon(accent, label)}
  <circle cx="600" cy="230" r="64" fill="#FFFFFF" stroke="{accent}" stroke-width="12"/>
  {mark_at(600, 230, 2.3)}
  <text x="600" y="1105" text-anchor="middle" font-family="{FONT}" font-size="34"
        font-weight="600" letter-spacing="8" fill="#485781">BPLUGINS AWARDS · 2026</text>
</svg>
"""
    path = os.path.join(ODIR, fname)
    open(path, "w").write(svg)
    xml.dom.minidom.parse(path)
    print(f"wrote crest/{fname}")
print("done, all valid XML")
