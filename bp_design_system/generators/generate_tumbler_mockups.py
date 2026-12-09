#!/usr/bin/env python3
"""Tumbler mockups: front view of a 20oz skinny tumbler showing each wrap's visible slice."""
import os
import xml.dom.minidom

TDIR = "/Users/hayat/Studio/bplugins-v2/material_design/tumbler"
ODIR = os.path.join(TDIR, "mockups")
os.makedirs(ODIR, exist_ok=True)

NAMES = ["01-classic-white", "02-navy", "03-icon-field", "04-step-repeat", "05-big-mark"]
SLICES = {"05-big-mark": 250}  # wrap x where the visible slice starts; default centers zone A

BODY = ("M 412 302 L 436 985 C 438 1012 452 1024 472 1024 L 728 1024 "
        "C 748 1024 762 1012 764 985 L 788 302 Z")

def parts_of(name):
    src = open(os.path.join(TDIR, f"{name}.svg")).read()
    defs = src.split("<defs>", 1)[1].split("</defs>", 1)[0]
    body = src.split("</defs>", 1)[1].rsplit("</svg>", 1)[0]
    return defs, body

for name in NAMES:
    defs, art = parts_of(name)
    sx = SLICES.get(name, 17.5)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <title>bPlugins tumbler mockup — {name}</title>
  <defs>{defs}
    <clipPath id="tbodyClip"><path d="{BODY}"/></clipPath>
    <clipPath id="tsliceClip"><rect x="{sx}" y="0" width="430" height="820"/></clipPath>
    <linearGradient id="tcyl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000000" stop-opacity="0.16"/>
      <stop offset="0.13" stop-color="#000000" stop-opacity="0.04"/>
      <stop offset="0.32" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.72" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.9" stop-color="#000000" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="tsheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.14" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="0.24" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="0.36" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="tlid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000000" stop-opacity="0.10"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="#EEF2F8"/>
  <ellipse cx="600" cy="1058" rx="235" ry="20" fill="#000000" opacity="0.10"/>
  <rect x="430" y="196" width="340" height="52" rx="20" fill="#E9EDF4" stroke="#C9D2E4" stroke-width="3.5"/>
  <rect x="404" y="240" width="392" height="66" rx="22" fill="#DDE3EE" stroke="#C9D2E4" stroke-width="3.5"/>
  <path d="{BODY}" fill="#FDFDFE"/>
  <g clip-path="url(#tbodyClip)">
    <g transform="translate(412 302) scale(0.874) translate(-{sx} 0)">
      <g clip-path="url(#tsliceClip)">{art}</g>
    </g>
    <rect x="400" y="290" width="400" height="750" fill="url(#tcyl)"/>
    <rect x="400" y="290" width="400" height="750" fill="url(#tsheen)"/>
    <rect x="400" y="302" width="400" height="60" fill="url(#tlid)"/>
  </g>
  <path d="{BODY}" fill="none" stroke="#C9D2E4" stroke-width="4"/>
</svg>
"""
    out = os.path.join(ODIR, f"{name}-mockup.svg")
    open(out, "w").write(svg)
    xml.dom.minidom.parse(out)
    print(f"wrote mockups/{name}-mockup.svg")
print("done, all valid XML")
