#!/usr/bin/env python3
"""Gumroad banner — bPlugins Plugin Customization Service."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/gumroad"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_WHITE = "".join(paths[2:]).replace("#101828", "#FFFFFF")
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"

GRADS = """
    <linearGradient id="gBrand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/>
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
    <radialGradient id="glow">
      <stop offset="0" stop-color="#146EF5" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#146EF5" stop-opacity="0"/>
    </radialGradient>
"""

def mark_at(cx, cy, s):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{MARK}</g>'

def lockup(x, y, s):
    return f'<g transform="translate({x} {y}) scale({s})">{MARK}{WORD_WHITE}</g>'

def txt(x, y, size, content, fill, weight=600, ls=0, anchor="start"):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{content}</text>')

def blk(x, y, s, grad, rot, op=0.9):
    return (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{round(s * 0.24)}" fill="{grad}" '
            f'opacity="{op}" transform="rotate({rot} {x + s / 2} {y + s / 2})"/>')

def sliders_card(x, y, w=420, h=270):
    m = 40
    tx, tw = x + m, w - 2 * m
    rows = []
    for i, (frac, grad) in enumerate([(0.65, "url(#gBlue)"), (0.4, "url(#gOrange)"), (0.82, "url(#gViolet)")]):
        ty = y + 65 + i * 80
        rows.append(f'<rect x="{tx}" y="{ty}" width="{tw}" height="10" rx="5" fill="#1A1347"/>')
        rows.append(f'<rect x="{tx}" y="{ty}" width="{tw * frac:.0f}" height="10" rx="5" fill="{grad}"/>')
        rows.append(f'<circle cx="{tx + tw * frac:.0f}" cy="{ty + 5}" r="14" fill="#FFFFFF"/>')
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="24" fill="#100A38" '
            f'stroke="#262055" stroke-width="2"/>' + "".join(rows))

def svg(w, h, title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
            f'viewBox="0 0 {w} {h}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n'
            f'  <rect width="{w}" height="{h}" fill="#070127"/>\n{body}\n</svg>\n')

# ---------------------------------------------------------------- 16:9 cover
cover = svg(1280, 720, "Plugin Customization Service — Gumroad cover 1280x720", f"""
  <circle cx="950" cy="360" r="520" fill="url(#glow)"/>
  {lockup(80, 58, 0.95)}
  {txt(80, 205, 20, "BPLUGINS &#183; SERVICE", "#8FA3D0", 600, 5)}
  {txt(80, 285, 68, "Plugin", "#FFFFFF", 700)}
  {txt(80, 365, 68, "Customization", "#FFFFFF", 700)}
  {txt(80, 445, 68, "Service.", "url(#gBrand)", 700)}
  {txt(80, 505, 21, "Need one of our plugins to do more? Pick a customization", "#C7D2F0", 500)}
  {txt(80, 537, 21, "type, share the details &#8212; our developers build it for you.", "#C7D2F0", 500)}
  <rect x="80" y="575" width="220" height="52" rx="26" fill="none" stroke="#FF7A00" stroke-width="2.5"/>
  {txt(190, 608, 22, "Starts at $150", "#FFFFFF", 600, 0, "middle")}
  {txt(80, 678, 16, "bplugins.com", "#8FA3D0", 500, 2)}
  {mark_at(1000, 190, 5.5)}
  {sliders_card(790, 330)}
  {blk(730, 110, 40, "url(#gOrange)", 12)}
  {blk(1180, 84, 34, "url(#gViolet)", -10)}
  {blk(1200, 630, 36, "url(#gBlue)", 8)}
  <rect x="0" y="710" width="1280" height="10" fill="url(#gBrand)"/>""")

# ------------------------------------------------------- wide strip (2x 1005x297)
wide = svg(2010, 594, "Plugin Customization Service — wide banner 2010x594", f"""
  <circle cx="1550" cy="300" r="520" fill="url(#glow)"/>
  {lockup(80, 48, 1.0)}
  {txt(80, 272, 88, "Plugin Customization", "#FFFFFF", 700)}
  {txt(80, 380, 88, "Service.", "url(#gBrand)", 700)}
  <rect x="530" y="329" width="210" height="52" rx="26" fill="none" stroke="#FF7A00" stroke-width="2.5"/>
  {txt(635, 362, 22, "Starts at $150", "#FFFFFF", 600, 0, "middle")}
  {txt(80, 478, 24, "Pick a customization type, share the details &#8212; our developers build it for you.", "#C7D2F0", 500)}
  {txt(80, 540, 16, "bplugins.com", "#8FA3D0", 500, 2)}
  {sliders_card(1390, 165, 400, 260)}
  {mark_at(1895, 295, 4)}
  {blk(1330, 78, 36, "url(#gOrange)", 12)}
  {blk(1835, 88, 30, "url(#gViolet)", -10)}
  {blk(1945, 480, 34, "url(#gBlue)", 8)}
  <rect x="0" y="584" width="2010" height="10" fill="url(#gBrand)"/>""")

FILES = {"customization-service-cover-16x9.svg": cover,
         "customization-service-banner-wide.svg": wide}
for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote gumroad/{name}")
print("done, all valid XML")
