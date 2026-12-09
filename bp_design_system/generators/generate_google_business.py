#!/usr/bin/env python3
"""bPlugins Google Business Profile — profile icon (720 x 720) and cover photo (1080 x 608).

Google shows the profile icon cropped to a circle and crops the cover differently on phone,
desktop and Maps, so every design keeps its key content inside a centred safe zone.
"""
import base64, os, re, glob
import xml.dom.minidom

ROOT = "/Users/hayat/Studio/bplugins-v2"
SRC_LOGO = f"{ROOT}/wp-content/uploads/2025/05/logo-2-dark.svg"
ICONS = f"{ROOT}/wp-content/themes/b-technologies/assets/images/products/icons"
ODIR = f"{ROOT}/material_design/google_business"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_WO = MARK.replace("#146EF5", "#FFFFFF")  # white body, orange piece — for brand blue
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"
TAGLINE = "Plugins &amp; blocks for WordPress"

GRADS = """
    <linearGradient id="gSpec" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.5" stop-color="#856BFE"/><stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gDiag" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#146EF5"/><stop offset="0.55" stop-color="#856BFE"/><stop offset="1" stop-color="#FF7A00"/>
    </linearGradient>
    <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#18D4FD"/><stop offset="1" stop-color="#0040E3"/>
    </linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#146EF5" stop-opacity="0.45"/><stop offset="1" stop-color="#146EF5" stop-opacity="0"/></radialGradient>
    <radialGradient id="glowO"><stop offset="0" stop-color="#FF7A00" stop-opacity="0.32"/><stop offset="1" stop-color="#FF7A00" stop-opacity="0"/></radialGradient>
"""


def mark_at(cx, cy, s, which=MARK, op=1):
    return f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s:.4f})" opacity="{op}">{which}</g>'


def lockup_at(cx, cy, s, word=WORD_DARK, mk=MARK):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s:.4f})">{mk}{word}</g>'


def txt(x, y, size, content, fill, weight=600, ls=0, anchor="middle", font=FONT, op=1):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" font-size="{size}" '
            f'font-weight="{weight}" letter-spacing="{ls}" fill="{fill}" opacity="{op}">{content}</text>')


def svg(w, h, title, body, extra=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">\n'
            f'  <title>{title}</title>\n  <defs>{GRADS}{extra}</defs>\n{body}\n</svg>\n')


def product_icon(name, x, y, size, rot=0, op=1):
    """A real product icon, embedded as an isolated image so its internal ids can't collide."""
    raw = open(f"{ICONS}/{name}.svg", "rb").read()
    uri = "data:image/svg+xml;base64," + base64.b64encode(raw).decode()
    tr = f' transform="rotate({rot} {x + size / 2} {y + size / 2})"' if rot else ""
    return f'<image href="{uri}" x="{x}" y="{y}" width="{size}" height="{size}" opacity="{op}"{tr}/>'


FILES = {}

# ================================================================ profile icons (720 x 720)
S = 720
MK = 9.4   # mark ≈ 352 px wide — comfortably inside the circular crop
FILES["icon-01-white.svg"] = svg(S, S, "bPlugins Google Business icon 01 — white", f"""
  <rect width="{S}" height="{S}" fill="#FFFFFF"/>
  {mark_at(360, 360, MK)}""")
FILES["icon-02-blue.svg"] = svg(S, S, "bPlugins Google Business icon 02 — brand blue", f"""
  <rect width="{S}" height="{S}" fill="#146EF5"/>
  <circle cx="360" cy="360" r="300" fill="url(#gBlue)" opacity=".35"/>
  {mark_at(360, 360, MK, MARK_WO)}""")
FILES["icon-03-navy.svg"] = svg(S, S, "bPlugins Google Business icon 03 — navy", f"""
  <rect width="{S}" height="{S}" fill="#070127"/>
  <circle cx="360" cy="360" r="330" fill="url(#glow)"/>
  {mark_at(360, 360, MK)}""")

# ================================================================ covers (1080 x 608)
W, H = 1080, 608

# 01 navy hero
FILES["cover-01-navy-hero.svg"] = svg(W, H, "bPlugins Google Business cover 01 — navy hero", f"""
  <rect width="{W}" height="{H}" fill="#070127"/>
  <circle cx="300" cy="120" r="420" fill="url(#glow)"/>
  <circle cx="860" cy="540" r="380" fill="url(#glowO)"/>
  {mark_at(70, 540, 9, MARK_MONO, .06)}
  {mark_at(1010, 80, 7, MARK_MONO, .06)}
  {lockup_at(540, 268, 2.9, WORD_WHITE)}
  <rect x="470" y="336" width="140" height="6" rx="3" fill="url(#gSpec)"/>
  {txt(540, 398, 30, TAGLINE, "#C7D2F0", 500, 1)}
  {txt(540, 444, 20, "BPLUGINS.COM", "#8FA3D0", 600, 6)}
  <rect y="{H - 10}" width="{W}" height="10" fill="url(#gSpec)"/>""")

# 02 product family — real product icons around the lockup
# Only these icons are full-colour artwork; the rest are single-colour glyphs styled by site CSS.
ring = ["3d-viewer", "html5-video-player", "pdf-poster", "html5-audio-player", "document-embedder",
        "b-blocks", "advanced-post-block", "advance-custom-html", "voice-feedback"]
slots = [(175, 50, -8), (335, 34, 6), (495, 54, -4), (655, 34, 8), (815, 50, -6),
         (255, 470, 6), (415, 490, -6), (575, 470, 5), (735, 490, -7)]
icons = "".join(product_icon(n, x, y, 90, r) for n, (x, y, r) in zip(ring, slots))
FILES["cover-02-product-family.svg"] = svg(W, H, "bPlugins Google Business cover 02 — product family", f"""
  <rect width="{W}" height="{H}" fill="#F6F9FF"/>
  {icons}
  <rect x="250" y="210" width="580" height="190" rx="95" fill="#FFFFFF" stroke="#DCE4F5" stroke-width="2"/>
  {lockup_at(540, 288, 2.15)}
  {txt(540, 360, 22, TAGLINE, "#485781", 600, .5)}""")

# 03 building blocks
blocks = "".join(
    f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{s * .24:.0f}" fill="#FFFFFF" opacity="{o}" '
    f'transform="rotate({r} {x + s / 2} {y + s / 2})"/>'
    for x, y, s, r, o in [(70, 60, 120, -10, .12), (880, 40, 150, 12, .1), (40, 400, 160, 8, .1),
                          (900, 420, 120, -8, .13), (220, 470, 70, 14, .16), (790, 100, 70, -14, .16),
                          (180, 190, 54, 20, .18), (850, 300, 54, -18, .18)])
FILES["cover-03-building-blocks.svg"] = svg(W, H, "bPlugins Google Business cover 03 — building blocks", f"""
  <rect width="{W}" height="{H}" fill="url(#gBlue)"/>
  {blocks}
  {mark_at(540, 220, 3.6, MARK_WO)}
  <g transform="translate({540 - 125.75 * 2.3:.1f} {350 - 20 * 2.3:.1f}) scale(2.3)">{WORD_WHITE}</g>
  {txt(540, 430, 28, "Building blocks for the web", "#FFFFFF", 500, .5, op=.92)}""")

# 04 spectrum
FILES["cover-04-spectrum.svg"] = svg(W, H, "bPlugins Google Business cover 04 — spectrum", f"""
  <rect width="{W}" height="{H}" fill="url(#gDiag)"/>
  <circle cx="1000" cy="-40" r="300" fill="#FFFFFF" opacity=".07"/>
  <circle cx="60" cy="640" r="260" fill="#FFFFFF" opacity=".07"/>
  {lockup_at(540, 276, 2.9, WORD_WHITE, MARK_MONO)}
  {txt(540, 380, 30, TAGLINE, "#FFFFFF", 500, 1, op=.92)}
  {txt(540, 426, 20, "BPLUGINS.COM", "#FFFFFF", 600, 6, op=.75)}""")

# 05 code
code_lines = ["&lt;?php", "add_action( 'init', 'bplugins_build' );", "function bplugins_build() {",
              "    while ( alive ) { ship(); }", "}", "register_block_type( __DIR__ );",
              "$blocks = array( 'slider', 'video', 'pdf' );", "wp_enqueue_script( 'bplugins' );"]
code_bg = "".join(txt(60 + (i % 2) * 540, 70 + i * 66, 22, l, "#485781", 500, 0, "start", MONO, .16)
                  for i, l in enumerate(code_lines))
FILES["cover-05-code.svg"] = svg(W, H, "bPlugins Google Business cover 05 — code", f"""
  <rect width="{W}" height="{H}" fill="#101828"/>
  {code_bg}
  <rect x="210" y="170" width="660" height="268" rx="28" fill="#0B1022" stroke="#262F48" stroke-width="2"/>
  <circle cx="246" cy="204" r="7" fill="#F64C7F"/><circle cx="270" cy="204" r="7" fill="#FFB460"/><circle cx="294" cy="204" r="7" fill="#34E074"/>
  {lockup_at(540, 290, 2.2, WORD_WHITE)}
  <text x="540" y="384" text-anchor="middle" font-family="{MONO}" font-size="26" font-weight="600">
    <tspan fill="#856BFE">while</tspan><tspan fill="#C7D2F0"> ( alive ) {{ </tspan><tspan fill="#18D4FD">build</tspan><tspan fill="#C7D2F0">(); </tspan><tspan fill="#FF7A00">ship</tspan><tspan fill="#C7D2F0">(); }}</tspan>
  </text>""")

for name, content in FILES.items():
    p = os.path.join(ODIR, name)
    open(p, "w").write(content)
    xml.dom.minidom.parse(p)
    print(f"wrote google_business/{name} ({len(content) / 1024:.0f} KB)")
print("done, all valid XML")
