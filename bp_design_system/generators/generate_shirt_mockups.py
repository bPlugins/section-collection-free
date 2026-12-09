#!/usr/bin/env python3
"""T-shirt mockups: place each print artwork on a vector tee in its garment color."""
import os, re
import xml.dom.minidom

TDIR = "/Users/hayat/Studio/bplugins-v2/material_design/tshirt"
ODIR = os.path.join(TDIR, "mockups")
os.makedirs(ODIR, exist_ok=True)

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

# one tee silhouette shared by all mockups (front view, crew neck)
BODY = ("M 487 242 C 447 248 390 260 352 272 C 300 292 245 320 196 352 L 143 480 "
        "C 141 494 148 504 162 508 L 272 552 C 286 557 298 552 302 540 L 337 452 "
        "L 333 1020 C 333 1042 345 1052 365 1052 L 835 1052 C 855 1052 867 1042 867 1020 "
        "L 863 452 L 898 540 C 902 552 914 557 928 552 L 1038 508 C 1052 504 1059 494 1057 480 "
        "L 1004 352 C 955 320 900 292 848 272 C 810 260 753 248 713 242 "
        "C 675 300 525 300 487 242 Z")
NECK_BACK = "M 487 242 C 525 218 675 218 713 242 C 675 258 525 258 487 242 Z"
COLLAR = ("M 487 242 C 525 300 675 300 713 242 L 703 252 C 668 322 532 322 497 252 Z")

VARIANTS = [
    ("01-core-lockup",     "#FDFDFE", "#E6EAF3", "#C9D2E4", 0.05),
    ("02-night-build",     "#070127", "#150E45", "#241A5E", 0.28),
    ("03-dev-braces",      "#17181C", "#23252B", "#31343C", 0.28),
    ("04-big-mark",        "#FDFDFE", "#E6EAF3", "#C9D2E4", 0.05),
    ("05-think-build-ship","#070127", "#150E45", "#241A5E", 0.28),
]

def artwork_of(name):
    src = open(os.path.join(TDIR, f"{name}.svg")).read()
    body = src.split("</defs>", 1)[1].rsplit("</svg>", 1)[0]
    body = re.sub(r"<!-- shirt color preview.*?</g>", "", body, flags=re.S)
    return body

for name, shirt, band, line, shade in VARIANTS:
    art = artwork_of(name)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <title>bPlugins t-shirt mockup — {name}</title>
  <defs>{GRADS}
    <linearGradient id="sideShade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000000" stop-opacity="{shade}"/>
      <stop offset="0.18" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.82" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity="{shade}"/>
    </linearGradient>
    <clipPath id="bodyClip"><path d="{BODY}"/></clipPath>
  </defs>
  <rect width="1200" height="1200" fill="#EEF2F8"/>
  <ellipse cx="600" cy="1078" rx="330" ry="26" fill="#000000" opacity="0.10"/>
  <path d="{NECK_BACK}" fill="{band}"/>
  <path d="{BODY}" fill="{shirt}" stroke="{line}" stroke-width="4"/>
  <g clip-path="url(#bodyClip)">
    <rect x="120" y="200" width="960" height="900" fill="url(#sideShade)"/>
    <ellipse cx="600" cy="336" rx="118" ry="24" fill="#000000" opacity="0.07"/>
    <path d="M 380 910 C 470 894 540 908 590 900 M 620 960 C 700 948 760 962 820 952"
          fill="none" stroke="#000000" stroke-opacity="0.05" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(435 380) scale(0.275)">{art}</g>
  </g>
  <path d="{COLLAR}" fill="{band}" stroke="{line}" stroke-width="3"/>
  <path d="M 352 272 C 345 330 340 400 337 452 M 848 272 C 855 330 860 400 863 452"
        fill="none" stroke="{line}" stroke-width="3" stroke-opacity="0.8"/>
  <path d="M 337 1014 L 863 1014" stroke="{line}" stroke-width="3" stroke-opacity="0.7"/>
  <path d="M 290 528 L 316 464 M 1056 476 L 1002 356" fill="none" stroke="{line}"
        stroke-width="3" stroke-opacity="0.7"/>
</svg>
"""
    out = os.path.join(ODIR, f"{name}-mockup.svg")
    open(out, "w").write(svg)
    xml.dom.minidom.parse(out)
    print(f"wrote mockups/{name}-mockup.svg ({len(svg)/1024:.0f} KB)")
print("done, all valid XML")
