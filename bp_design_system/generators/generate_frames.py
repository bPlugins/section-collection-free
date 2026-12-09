#!/usr/bin/env python3
"""bPlugins award profile frames — crest-derived rings with transparent photo center, 1200px."""
import os, re, math
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/profile_frame"
PDIR = os.path.join(ODIR, "previews")
os.makedirs(PDIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
S = 1200
CX, CY = 600, 580

def mark_at(cx, cy, s):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{MARK}</g>'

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
        sc = 1.12 - 0.5 * t
        parts.append(_leaf(x, y, ang + 42, sc, accent))
        parts.append(_leaf(x, y, ang - 42, sc, accent))
    xt, yt, angt = _bez(1.0)
    parts.append(_leaf(xt, yt, angt, 0.62, accent))
    left = "".join(parts)
    return (f'<g transform="translate({CX} {CY}) scale(1.42) translate(-600 -540)">{left}</g>'
            f'<g transform="translate({S} 0) scale(-1 1)">'
            f'<g transform="translate({CX} {CY}) scale(1.42) translate(-600 -540)">{left}</g></g>')

def ribbon(accent, label):
    return (f'<polygon points="240,972 95,972 152,1022 95,1072 240,1072" fill="{accent}"/>'
            f'<polygon points="960,972 1105,972 1048,1022 1105,1072 960,1072" fill="{accent}"/>'
            f'<rect x="225" y="953" width="750" height="126" rx="12" fill="{accent}"/>'
            f'<text x="600" y="1033" text-anchor="middle" font-family="{FONT}" font-size="55" '
            f'font-weight="700" letter-spacing="4" fill="#FFFFFF">{label}</text>')

AWARDS = [
    ("01-best-idea.svg", "BEST IDEA PROVIDER", "#FF7A00"),
    ("02-bug-hunter.svg", "BUG HUNTER", "#0B8E41"),
    ("03-top-shipper.svg", "TOP SHIPPER", "#146EF5"),
    ("04-customer-hero.svg", "CUSTOMER HERO", "#F64C7F"),
    ("05-team-player.svg", "TEAM PLAYER", "#856BFE"),
]

for fname, label, accent in AWARDS:
    frame = f"""  {laurel(accent)}
  <circle cx="{CX}" cy="{CY}" r="448" fill="none" stroke="{accent}" stroke-width="26"/>
  <circle cx="{CX}" cy="{CY}" r="415" fill="none" stroke="{accent}" stroke-width="5"
          stroke-dasharray="4 16" stroke-linecap="round" opacity="0.6"/>
  {ribbon(accent, label)}
  <circle cx="600" cy="132" r="68" fill="#FFFFFF" stroke="{accent}" stroke-width="13"/>
  {mark_at(600, 132, 2.4)}"""
    prod = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{S}" height="{S}" '
            f'viewBox="0 0 {S} {S}">\n  <title>bPlugins award profile frame — {label.title()} '
            f'(center transparent for the photo)</title>\n{frame}\n</svg>\n')
    prev = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{S}" height="{S}" '
            f'viewBox="0 0 {S} {S}">\n  <title>bPlugins award profile frame — {label.title()} '
            f'(preview with photo placeholder)</title>\n'
            f'  <rect width="{S}" height="{S}" fill="#EEF2F8"/>\n'
            f'  <clipPath id="ph"><circle cx="{CX}" cy="{CY}" r="435"/></clipPath>\n'
            f'  <circle cx="{CX}" cy="{CY}" r="435" fill="#DDE3EE"/>\n'
            f'  <g clip-path="url(#ph)" fill="#B7C2D8">'
            f'<circle cx="{CX}" cy="{CY - 100}" r="160"/>'
            f'<ellipse cx="{CX}" cy="{CY + 390}" rx="270" ry="220"/></g>\n{frame}\n</svg>\n')
    open(os.path.join(ODIR, fname), "w").write(prod)
    open(os.path.join(PDIR, fname), "w").write(prev)
    xml.dom.minidom.parse(os.path.join(ODIR, fname))
    xml.dom.minidom.parse(os.path.join(PDIR, fname))
    print(f"wrote profile_frame/{fname}")
print("done, all valid XML")
