#!/usr/bin/env python3
"""bPlugins laptop stickers — die-cut designs at real sizes + a kiss-cut sheet."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/sticker"
PDIR = os.path.join(ODIR, "previews")
os.makedirs(PDIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "".join(paths[:2])
WORD_DARK = "".join(paths[2:])
FONT = "Helvetica Neue, Helvetica, Arial, sans-serif"
MONO = "Menlo, Consolas, monospace"

def mark_at(cx, cy, s):
    return (f'<g transform="translate({cx - 18.73 * s:.1f} {cy - 17.64 * s:.1f}) scale({s})">{MARK}</g>')

def lockup_at(cx, cy, s):
    return f'<g transform="translate({cx - 99.7 * s:.1f} {cy - 20 * s:.1f}) scale({s})">{MARK}{WORD_DARK}</g>'

# each sticker: (name, w_in, h_in, body) — body draws at 100 units/inch, transparent bg
def s_mark_circle(cx=150, cy=150):
    return (f'<circle cx="{cx}" cy="{cy}" r="148" fill="#FFFFFF"/>'
            f'<circle cx="{cx}" cy="{cy}" r="130" fill="#070127"/>'
            + mark_at(cx, cy, 4.2))

def s_hashtag(x=0, y=0):
    return (f'<rect x="{x}" y="{y}" width="350" height="125" rx="62.5" fill="#FFFFFF"/>'
            f'<rect x="{x + 11}" y="{y + 11}" width="328" height="103" rx="51.5" fill="#146EF5"/>'
            f'<text x="{x + 175}" y="{y + 82}" text-anchor="middle" font-family="{FONT}" '
            f'font-size="56" font-weight="700" letter-spacing="1" fill="#FFFFFF">#bplugins</text>')

def s_braces(x=0, y=0):
    return (f'<rect x="{x}" y="{y}" width="300" height="200" rx="40" fill="#FFFFFF" '
            f'stroke="#DCE4F5" stroke-width="2"/>'
            f'<text x="{x + 70}" y="{y + 133}" text-anchor="middle" font-family="{MONO}" '
            f'font-size="96" fill="#070127">{{</text>'
            f'<text x="{x + 230}" y="{y + 133}" text-anchor="middle" font-family="{MONO}" '
            f'font-size="96" fill="#070127">}}</text>'
            + mark_at(x + 150, y + 100, 2.6))

def s_php(x=0, y=0):
    return (f'<rect x="{x}" y="{y}" width="450" height="110" rx="26" fill="#FFFFFF"/>'
            f'<rect x="{x + 10}" y="{y + 10}" width="430" height="90" rx="18" fill="#101828"/>'
            f'<text x="{x + 225}" y="{y + 68}" text-anchor="middle" font-family="{MONO}" '
            f'font-size="36" font-weight="700">'
            f'<tspan fill="#856BFE">&lt;?php </tspan><tspan fill="#18D4FD">echo </tspan>'
            f"<tspan fill=\"#FF7A00\">'hi'</tspan><tspan fill=\"#FFFFFF\">;</tspan>"
            f'<tspan fill="#856BFE"> ?&gt;</tspan></text>')

def s_lockup(x=0, y=0):
    return (f'<rect x="{x}" y="{y}" width="400" height="110" rx="28" fill="#FFFFFF" '
            f'stroke="#DCE4F5" stroke-width="2"/>'
            + lockup_at(x + 200, y + 55, 1.7))

VARIANTS = [
    ("01-mark-circle.svg", 3, 3, s_mark_circle()),
    ("02-hashtag-pill.svg", 3.5, 1.25, s_hashtag()),
    ("03-dev-braces.svg", 3, 2, s_braces()),
    ("04-php-echo.svg", 4.5, 1.1, s_php()),
    ("05-lockup.svg", 4, 1.1, s_lockup()),
]

def svg(w_in, h_in, title, body, bg=None):
    vw, vh = round(w_in * 100), round(h_in * 100)
    bgr = f'<rect width="{vw}" height="{vh}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w_in}in" height="{h_in}in" '
            f'viewBox="0 0 {vw} {vh}">\n  <title>{title}</title>\n{bgr}{body}\n</svg>\n')

for name, w, h, body in VARIANTS:
    label = name[3:-4].replace("-", " ")
    open(os.path.join(ODIR, name), "w").write(
        svg(w, h, f"bPlugins laptop sticker — {label}, {w} x {h} in", body))
    open(os.path.join(PDIR, name), "w").write(
        svg(w, h, f"bPlugins laptop sticker — {label} (preview)", body, "#EEF2F8"))
    xml.dom.minidom.parse(os.path.join(ODIR, name))
    print(f"wrote sticker/{name}")

# kiss-cut sheet — US Letter, all five + a bonus mini mark
sheet_body = "".join([
    f'<g transform="translate(60 60)">{s_lockup()}</g>',
    f'<g transform="translate(60 230)">{s_php()}</g>',
    f'<g transform="translate(60 400)">{s_hashtag()}</g>',
    f'<g transform="translate(60 585)">{s_mark_circle()}</g>',
    f'<g transform="translate(420 585)">{s_braces()}</g>',
    f'<g transform="translate(420 845)"><circle cx="80" cy="80" r="78" fill="#FFFFFF"/>'
    f'<circle cx="80" cy="80" r="66" fill="#070127"/>{mark_at(80, 80, 2.1)}</g>',
])
open(os.path.join(ODIR, "sticker-sheet.svg"), "w").write(
    svg(8.5, 11, "bPlugins kiss-cut sticker sheet — US Letter", sheet_body, "#FFFFFF"))
open(os.path.join(PDIR, "sticker-sheet.svg"), "w").write(
    svg(8.5, 11, "bPlugins kiss-cut sticker sheet (preview)", sheet_body, "#EEF2F8"))
xml.dom.minidom.parse(os.path.join(ODIR, "sticker-sheet.svg"))
print("wrote sticker/sticker-sheet.svg — all valid XML")
