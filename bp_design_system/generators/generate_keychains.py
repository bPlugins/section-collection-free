#!/usr/bin/env python3
"""bPlugins keychains — 2 in acrylic charms with die-cut border and ring hole, + mockups."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/keychain"
MKDIR = os.path.join(ODIR, "mockups")
os.makedirs(MKDIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
RAW_PATHS = paths[:2]
MARK = "".join(RAW_PATHS)
MARK_WO = MARK.replace("#146EF5", "#FFFFFF")
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
W, H = 220, 260  # 2.2 x 2.6 in at 100 units per inch; tab at top

GRADS = """
    <linearGradient id="gDiag" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/>
      <stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
"""

def mark_at(cx, cy, s, which=MARK):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{which}</g>'

TAB = ('<circle cx="110" cy="34" r="22" fill="#FFFFFF"/>'
       '<circle cx="110" cy="34" r="9" fill="none" stroke="#C9D2E4" stroke-width="2" '
       'stroke-dasharray="4 3"/>')

def charm(title, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="2.2in" height="2.6in" '
            f'viewBox="0 0 {W} {H}">\n  <title>{title}</title>\n  <defs>{GRADS}</defs>\n'
            f'{body}\n</svg>\n')

# outlined mark: white die-cut border drawn as heavy stroke behind the colored mark
mark_outline = ('<g stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round">'
                + "".join(RAW_PATHS) + "</g>")

FILES = {}

FILES["01-mark-charm.svg"] = charm("bPlugins keychain 01 — mark-shaped charm, 2 in", f"""
  {TAB}
  <g transform="translate({110 - 18.73 * 5:.1f} {140 - 17.64 * 5:.1f}) scale(5)">{mark_outline}{MARK}</g>
  <circle cx="110" cy="34" r="22" fill="#FFFFFF"/>
  <circle cx="110" cy="34" r="9" fill="none" stroke="#C9D2E4" stroke-width="2" stroke-dasharray="4 3"/>""")

FILES["02-navy-square.svg"] = charm("bPlugins keychain 02 — navy square charm, 2 in", f"""
  {TAB}
  <rect x="12" y="52" width="196" height="196" rx="46" fill="#FFFFFF"/>
  <rect x="22" y="62" width="176" height="176" rx="40" fill="#070127"/>
  {mark_at(110, 150, 3.6)}""")

FILES["03-circle-hashtag.svg"] = charm("bPlugins keychain 03 — circle hashtag charm, 2 in", f"""
  {TAB}
  <circle cx="110" cy="152" r="98" fill="#FFFFFF" stroke="#DCE4F5" stroke-width="2"/>
  {mark_at(110, 122, 2.9)}
  <text x="110" y="212" text-anchor="middle" font-family="{FONT}" font-size="25"
        font-weight="700" fill="#070127">#bplugins</text>""")

FILES["04-braces-charm.svg"] = charm("bPlugins keychain 04 — dev braces charm, 2 in", f"""
  {TAB}
  <rect x="8" y="54" width="204" height="156" rx="38" fill="#FFFFFF"/>
  <rect x="18" y="64" width="184" height="136" rx="32" fill="#17181C"/>
  <text x="60" y="154" text-anchor="middle" font-family="{MONO}" font-size="64"
        fill="#FFFFFF">{{</text>
  {mark_at(110, 130, 2.1)}
  <text x="160" y="154" text-anchor="middle" font-family="{MONO}" font-size="64"
        fill="#FFFFFF">}}</text>""")

FILES["05-spectrum-square.svg"] = charm("bPlugins keychain 05 — spectrum charm, 2 in", f"""
  {TAB}
  <rect x="12" y="52" width="196" height="196" rx="46" fill="#FFFFFF"/>
  <rect x="22" y="62" width="176" height="176" rx="40" fill="url(#gDiag)"/>
  {mark_at(110, 150, 3.6, MARK_MONO)}""")

for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote keychain/{name}")

# ------------------------------------------------------------------ mockups
def parts_of(name):
    s = open(os.path.join(ODIR, name)).read()
    return s.split("</defs>", 1)[1].rsplit("</svg>", 1)[0]

for name in FILES:
    art = parts_of(name)
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <title>bPlugins keychain mockup — {name[:-4]}</title>
  <defs>{GRADS}</defs>
  <rect width="1200" height="1200" fill="#EEF2F8"/>
  <ellipse cx="600" cy="1065" rx="300" ry="24" fill="#000000" opacity="0.08"/>
  <circle cx="600" cy="170" r="95" fill="none" stroke="#9AA7C4" stroke-width="16"/>
  <circle cx="600" cy="298" r="34" fill="none" stroke="#9AA7C4" stroke-width="12"/>
  <g transform="translate(214 220) scale(3.5)">{art}</g>
</svg>
"""
    out = os.path.join(MKDIR, f"{name[:-4]}-mockup.svg")
    open(out, "w").write(svg)
    xml.dom.minidom.parse(out)
    print(f"wrote mockups/{name[:-4]}-mockup.svg")
print("done, all valid XML")
