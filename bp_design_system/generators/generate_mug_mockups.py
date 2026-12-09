#!/usr/bin/env python3
"""Mug mockups: front view of an 11oz mug showing the visible half of each wrap."""
import os
import xml.dom.minidom

MDIR = "/Users/hayat/Studio/bplugins-v2/material_design/mug"
ODIR = os.path.join(MDIR, "mockups")
os.makedirs(ODIR, exist_ok=True)

NAMES = ["01-classic-white", "02-navy", "03-icon-field", "04-step-repeat", "05-big-mark"]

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

# mug body: top edge follows the front (lower) arc of the rim ellipse
BODY = ("M 330 340 A 230 40 0 0 0 790 340 "
        "L 790 795 C 790 855 720 880 560 880 C 400 880 330 855 330 795 Z")

def artwork_of(name):
    src = open(os.path.join(MDIR, f"{name}.svg")).read()
    return src.split("</defs>", 1)[1].rsplit("</svg>", 1)[0]

for name in NAMES:
    art = artwork_of(name)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <title>bPlugins mug mockup — {name}</title>
  <defs>{GRADS}
    <clipPath id="bodyClip"><path d="{BODY}"/></clipPath>
    <clipPath id="sliceClip"><rect x="0" y="0" width="415" height="375"/></clipPath>
    <linearGradient id="cyl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000000" stop-opacity="0.16"/>
      <stop offset="0.13" stop-color="#000000" stop-opacity="0.04"/>
      <stop offset="0.32" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.72" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.9" stop-color="#000000" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.12" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="0.22" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="0.34" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="rimShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000000" stop-opacity="0.10"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="#EEF2F8"/>
  <ellipse cx="600" cy="900" rx="300" ry="24" fill="#000000" opacity="0.10"/>
  <path d="M 780 460 C 1010 445 1035 690 780 700" fill="none" stroke="#C9D2E4" stroke-width="64"/>
  <path d="M 780 460 C 1010 445 1035 690 780 700" fill="none" stroke="#FDFDFE" stroke-width="52"/>
  <path d="{BODY}" fill="#FDFDFE"/>
  <g clip-path="url(#bodyClip)">
    <g transform="translate(330 400) scale(1.1084)">
      <g clip-path="url(#sliceClip)">{art}</g>
    </g>
    <rect x="320" y="300" width="480" height="600" fill="url(#cyl)"/>
    <rect x="320" y="300" width="480" height="600" fill="url(#sheen)"/>
    <rect x="320" y="345" width="480" height="70" fill="url(#rimShade)"/>
  </g>
  <path d="{BODY}" fill="none" stroke="#C9D2E4" stroke-width="4"/>
  <ellipse cx="560" cy="340" rx="230" ry="40" fill="#FDFDFE" stroke="#C9D2E4" stroke-width="4"/>
  <ellipse cx="560" cy="341" rx="202" ry="32" fill="#E7EBF2"/>
  <ellipse cx="560" cy="344" rx="202" ry="30" fill="#EEF1F7"/>
</svg>
"""
    out = os.path.join(ODIR, f"{name}-mockup.svg")
    open(out, "w").write(svg)
    xml.dom.minidom.parse(out)
    print(f"wrote mockups/{name}-mockup.svg ({len(svg)/1024:.0f} KB)")
print("done, all valid XML")
