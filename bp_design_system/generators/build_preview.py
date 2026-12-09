#!/usr/bin/env python3
"""Build the wallpaper preview page with the three SVGs embedded as data URIs."""
import base64, os, re

DIR = "/Users/hayat/Studio/bplugins-v2/wallpaper"
OUT = "/private/tmp/claude-501/-Users-hayat-Studio-bplugins-v2/c68434a5-59cf-4d12-b1b0-7c9e41152116/scratchpad/wallpaper-preview.html"

def data_uri(name):
    raw = open(f"{DIR}/{name}", "rb").read()
    return "data:image/svg+xml;base64," + base64.b64encode(raw).decode()

# small logo mark for the header, extracted from the site logo
src = open("/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg").read()
paths = re.findall(r"<path[^>]*/>", src)
mark = f'<svg viewBox="0 0 38 36" width="30" height="28" aria-hidden="true">{paths[0]}{paths[1]}</svg>'

d1, d2, d3, d4, d5, d6, d7, d8, d9, d10 = (data_uri(n) for n in
                      ("01-hero-light.svg", "02-building-blocks-dark.svg",
                       "03-icon-pattern-light.svg", "04-photozone-repeat.svg",
                       "05-building-blocks-minimal.svg", "06-gradient-horizon.svg",
                       "07-think-build-ship.svg", "08-code-wall.svg",
                       "09-big-mark-light.svg", "10-tint-confetti-light.svg"))

d11, d12, d13, d14, d15, d16 = (data_uri(n) for n in
                      ("11-product-family.svg", "12-product-cards-dark.svg",
                       "13-icon-constellation.svg", "14-lineup-light.svg",
                       "15-ecosystem-orbit.svg", "16-icon-mosaic.svg"))

CARDS = [
    ("01", "Reception &amp; entry", "Hero Wall", "01-hero-light.svg", d1,
     "The brand, front and center on a light ground: the full lockup with the line "
     "&ldquo;Crafting powerful plugins for WordPress,&rdquo; soft blue and orange glows, floating "
     "gradient blocks, and a faint oversized puzzle mark in the corner. This is the wall "
     "visitors should see first."),
    ("02", "Feature / meeting wall", "Building Blocks", "02-building-blocks-dark.svg", d2,
     "A deep navy feature wall. Gradient blocks drift up from the corners around the white "
     "lockup &mdash; every block color comes straight from the theme&rsquo;s own gradient presets "
     "&mdash; and a thin spectrum line anchors the floor. Strong backdrop for video calls and "
     "team photos."),
    ("03", "Working walls", "Icon Field", "03-icon-pattern-light.svg", d3,
     "A quiet repeating pattern of what bPlugins actually builds: puzzle pieces, block grids, "
     "code braces, play buttons, 3D cubes, and audio notes at whisper opacity. It sits behind "
     "desks and shelving without shouting."),
    ("04", "Photozone", "Step &amp; Repeat", "04-photozone-repeat.svg", d4,
     "A press-wall backdrop for the photo corner. The lockup, the puzzle mark, and the "
     "<strong>#bplugins</strong> hashtag repeat in offset rows, so any crop of any photo "
     "carries the brand and tells people what to tag. Bright white ground photographs "
     "cleanly; a thin brand-spectrum trim runs along the top and bottom edges."),
    ("05", "Quiet walls", "Building Blocks Minimal", "05-building-blocks-minimal.svg", d5,
     "The desktop-wallpaper composition at wall size: muted gradient blocks drifting across "
     "deep navy with the small colored mark in the corner &mdash; no headline, no lockup. For "
     "walls that should carry the brand without saying anything."),
    ("06", "Lounge / calm zones", "Gradient Horizon", "06-gradient-horizon.svg", d6,
     "The brand spectrum as a dusk glow rising from the floor line, a sparse starfield, and "
     "the monochrome mark floating above &mdash; the most atmospheric wall in the set."),
    ("07", "Motivation wall", "Think Build Ship", "07-think-build-ship.svg", d7,
     "The team motto at fifteen-inch letter height, with the mark as the period after SHIP "
     "and a spectrum underline. Pairs with the poster and shirt of the same name."),
    ("08", "Dev room", "While Alive", "08-code-wall.svg", d8,
     "The syntax-highlighted loop &mdash; while ( alive ) &#123; think(); build(); ship(); &#125; "
     "&mdash; in editor-dark colors with the lockup signing off below. Made for the room where "
     "the plugins actually get written."),
    ("09", "Statement light", "Big Mark Light", "09-big-mark-light.svg", d9,
     "White wall, one enormous full-color mark bleeding off the top corner, lockup and URL "
     "small at the base, spectrum strip along the floor. Bold from across the room, quiet up "
     "close."),
    ("10", "Breakout / kitchen", "Tint Confetti", "10-tint-confetti-light.svg", d10,
     "Pastel tints of the brand palette as soft scattered blocks on near-white, with a small "
     "colored mark in the corner. The lightest-touch wall &mdash; for spaces meant for lunch, "
     "not logos."),
    ("11", "Product showcase", "Product Family", "11-product-family.svg", d11,
     "Every logo from the official placard vectors: all ten product lockups in white cards "
     "under the We&nbsp;Love&nbsp;bPlugins header, the We&nbsp;&hearts;&nbsp;bPlugins / "
     "We&nbsp;&hearts;&nbsp;WordPress marks as a feature band, and the WordPress partner "
     "pill. The portfolio, on one wall."),
    ("12", "Product showcase &middot; dark", "Product Cards Dark", "12-product-cards-dark.svg", d12,
     "The navy twin of the family wall: ten product lockups in white cards under the kit "
     "lockup and tagline, with the We&nbsp;&hearts;&nbsp;WordPress pill beneath."),
    ("13", "Hallways / play area", "Icon Constellation", "13-icon-constellation.svg", d13,
     "The nine app icons floating like a constellation around the lockup and &ldquo;ONE FAMILY "
     "OF BLOCKS&rdquo; &mdash; colorful but airy."),
    ("14", "Corridor / showroom", "The Lineup", "14-lineup-light.svg", d14,
     "A light menu-board of all ten product lockups at matching height, two columns, under "
     "&ldquo;The lineup.&rdquo; The calm, catalog-style product wall."),
    ("15", "Feature wall", "Ecosystem Orbit", "15-ecosystem-orbit.svg", d15,
     "The bPlugins mark as the hub with all nine product icons orbiting on spokes &mdash; the "
     "plugin ecosystem as a diagram, at wall scale."),
    ("16", "Full-bleed accent wall", "Icon Mosaic", "16-icon-mosaic.svg", d16,
     "An edge-to-edge quilt: product icons on white tiles checkered with pastel tints, one "
     "navy #bplugins tile, and the kit mark among its products."),
    ("17", "Love wall / photo spot", "Hearts", "placard_svg-01-hearts.svg", data_uri("placard_svg-01-hearts.svg"),
     "From the placard vectors: We &hearts; bPlugins, We &hearts; WordPress and We Love "
     "bPlugins side by side, with red and blush hearts drifting around them."),
    ("18", "Hallways", "Icon Rain", "placard_svg-02-icon-rain.svg", data_uri("placard_svg-02-icon-rain.svg"),
     "Product icons drifting down the navy in staggered columns at mixed sizes and "
     "opacities, signed off by the white lockup."),
    ("19", "Breakout / reception", "Tint Badges", "placard_svg-03-tint-badges.svg", data_uri("placard_svg-03-tint-badges.svg"),
     "Each product icon in its own pastel circle scattered around the white medallion "
     "holding the mark &mdash; soft, friendly, and colorful."),
    ("20", "Corridor", "Marquee Bands", "placard_svg-04-marquee.svg", data_uri("placard_svg-04-marquee.svg"),
     "Six full-width bands: product lockups repeating on white stripes, icons repeating on "
     "tint stripes. Reads like a ticker of the whole catalog."),
    ("21", "Statement wall", "Supergraphic", "placard_svg-05-supergraphic.svg", data_uri("placard_svg-05-supergraphic.svg"),
     "The placard&rsquo;s crisp mark blown up to nine feet and cropped at the left edge, "
     "with five product lockups stacked in a clean rail beside it."),
]

LDIR = "/Users/hayat/Studio/bplugins-v2/material_design/logo"

def l_uri(name):
    raw = open(f"{LDIR}/{name}", "rb").read()
    return "data:image/svg+xml;base64," + base64.b64encode(raw).decode()

LOGOS = [
    ("logo-primary.svg", "Primary", "for light backgrounds", "background:#FFFFFF"),
    ("logo-reverse.svg", "Reverse", "for dark backgrounds", "background:#070127"),
    ("logo-mono-white.svg", "Monochrome White", "for gradients &amp; photos",
     "background:linear-gradient(135deg,#146EF5,#856BFE,#FF7A00)"),
]
logo_tiles = "\n".join(f"""
    <figure class="mini">
      <div class="logo-tile" style="{style}"><img src="{l_uri(fname)}" alt="bPlugins logo, {label}"></div>
      <figcaption><strong>{label}</strong> <span class="logo-use">{use}</span>
        <span class="chip mono">material_design/logo/{fname}</span></figcaption>
    </figure>""" for fname, label, use, style in LOGOS)
def ds_uri():
    raw = open("/Users/hayat/Studio/bplugins-v2/design_system/design_system.svg", "rb").read()
    return "data:image/svg+xml;base64," + base64.b64encode(raw).decode()

logos_html = f"""
  <section class="merch">
    <h2>Logos</h2>
    <p class="sec-note">transparent-background SVG &middot; built from the original vector paths</p>
    <div class="grid">{logo_tiles}</div>
    <figure class="mini mini-wide" style="margin-top: 20px;">
      <img src="{ds_uri()}" alt="bPlugins design system sheet">
      <figcaption><strong>Design system sheet</strong>
        <span class="logo-use">one canvas with logos, palette, gradients and motifs &mdash;
        imports into Figma as editable vectors</span>
        <span class="chip mono">design_system/design_system.svg</span></figcaption>
    </figure>
  </section>"""

MDIR = "/Users/hayat/Studio/bplugins-v2/material_design"

def m_uri(rel):
    # Some folders were later bundled into material_design/design_materials/.
    path = f"{MDIR}/{rel}"
    if not os.path.exists(path):
        path = f"{MDIR}/design_materials/{rel}"
    raw = open(path, "rb").read()
    return "data:image/svg+xml;base64," + base64.b64encode(raw).decode()

MERCH = [
    ("Mugs", "11 oz wrap &middot; 9 &times; 3.75 in &middot; shown on mug mockups; the linked "
     "files are the full flat wrap", "grid", [
        ("mug/01-classic-white.svg", "Classic White", "mug/mockups/01-classic-white-mockup.svg"),
        ("mug/02-navy.svg", "Navy", "mug/mockups/02-navy-mockup.svg"),
        ("mug/03-icon-field.svg", "Icon Field", "mug/mockups/03-icon-field-mockup.svg"),
        ("mug/04-step-repeat.svg", "Step &amp; Repeat", "mug/mockups/04-step-repeat-mockup.svg"),
        ("mug/05-big-mark.svg", "Big Mark", "mug/mockups/05-big-mark-mockup.svg"),
    ]),
    ("Business cards", "3.5 &times; 2 in &middot; front and back per variant &middot; contact "
     "details are sample placeholders to swap per person", "grid", [
        ("business_card/01-classic-front.svg", "Classic &middot; front"),
        ("business_card/01-classic-back.svg", "Classic &middot; back"),
        ("business_card/02-navy-front.svg", "Navy &middot; front"),
        ("business_card/02-navy-back.svg", "Navy &middot; back"),
        ("business_card/03-split-front.svg", "Split Panel &middot; front"),
        ("business_card/03-split-back.svg", "Split Panel &middot; back"),
        ("business_card/04-icon-front.svg", "Icon Field &middot; front"),
        ("business_card/04-icon-back.svg", "Icon Field &middot; back"),
        ("business_card/05-gradient-front.svg", "Gradient &middot; front"),
        ("business_card/05-gradient-back.svg", "Gradient &middot; back"),
    ]),
    ("Printable vCards", "3.5 &times; 2 in trim + 1/8 in bleed &middot; the QR code saves the "
     "contact straight to a phone (vCard 3.0, every code scan-tested) &middot; A4 10-up print "
     "sheets with crop marks in vcard/print_sheets/", "grid", [
        ("vcard/01-classic-front.svg", "Classic &middot; front"),
        ("vcard/01-classic-back.svg", "Classic &middot; back"),
        ("vcard/02-navy-front.svg", "Navy &middot; front"),
        ("vcard/02-navy-back.svg", "Navy &middot; back"),
        ("vcard/03-split-front.svg", "Split Panel &middot; front"),
        ("vcard/03-split-back.svg", "Split Panel &middot; back"),
        ("vcard/04-qr-hero-front.svg", "QR Hero &middot; front"),
        ("vcard/04-qr-hero-back.svg", "QR Hero &middot; back"),
        ("vcard/05-gradient-front.svg", "Gradient &middot; front"),
        ("vcard/05-gradient-back.svg", "Gradient &middot; back"),
    ]),
    ("Envelopes", "#10 &middot; 9.5 &times; 4.125 in", "wide", [
        ("envelope/01-classic.svg", "Classic"),
        ("envelope/02-watermark.svg", "Watermark"),
        ("envelope/03-navy-band.svg", "Navy Band"),
        ("envelope/04-icon-strip.svg", "Icon Strip"),
        ("envelope/05-gradient-corner.svg", "Gradient Corner"),
    ]),
    ("Letterhead", "A4 &middot; 210 &times; 297 mm &middot; matches the envelope family for a "
     "coordinated stationery set", "grid", [
        ("letterhead/01-classic.svg", "Classic"),
        ("letterhead/02-watermark.svg", "Watermark"),
        ("letterhead/03-navy-band.svg", "Navy Band"),
        ("letterhead/04-icon-strip.svg", "Icon Strip"),
        ("letterhead/05-gradient-corner.svg", "Gradient Corner"),
    ]),
    ("T-shirts", "front print &middot; 12 &times; 16 in &middot; shown on garment mockups; the "
     "linked files are the flat print artwork", "grid", [
        ("tshirt/01-core-lockup.svg", "Core Lockup &middot; white shirt",
         "tshirt/mockups/01-core-lockup-mockup.svg"),
        ("tshirt/02-night-build.svg", "Night Build &middot; navy shirt",
         "tshirt/mockups/02-night-build-mockup.svg"),
        ("tshirt/03-dev-braces.svg", "Dev Braces &middot; black shirt",
         "tshirt/mockups/03-dev-braces-mockup.svg"),
        ("tshirt/04-big-mark.svg", "Big Mark &middot; white shirt",
         "tshirt/mockups/04-big-mark-mockup.svg"),
        ("tshirt/05-think-build-ship.svg", "Think Build Ship &middot; navy shirt",
         "tshirt/mockups/05-think-build-ship-mockup.svg"),
    ]),
    ("Notebooks &amp; notepads", "A5 &middot; 148 &times; 210 mm &middot; five cover variants plus "
     "ruled and dot-grid tear-off sheets", "grid", [
        ("notebook/01-classic-navy.svg", "Classic Navy"),
        ("notebook/02-icon-field.svg", "Icon Field"),
        ("notebook/03-big-mark.svg", "Big Mark"),
        ("notebook/04-think-build-ship.svg", "Think Build Ship"),
        ("notebook/05-gradient.svg", "Gradient"),
        ("notebook/notepad-lined.svg", "Notepad &middot; ruled"),
        ("notebook/notepad-dotgrid.svg", "Notepad &middot; dot grid"),
    ]),
    ("ID badges", "CR80 card &middot; 2.125 &times; 3.375 in portrait &middot; name, initials and "
     "ID are placeholders to swap per person", "grid", [
        ("id_badge/01-classic.svg", "Classic"),
        ("id_badge/02-navy.svg", "Navy"),
        ("id_badge/03-navy-band.svg", "Navy Band"),
        ("id_badge/04-icon-field.svg", "Icon Field"),
        ("id_badge/05-gradient.svg", "Gradient"),
    ]),
    ("Door signs", "room plate &middot; 10 &times; 4 in &middot; one system, five rooms named "
     "after the kit&rsquo;s icon motifs, each with its own accent color", "grid", [
        ("door_sign/01-blocks.svg", "Blocks &middot; meeting room"),
        ("door_sign/02-player.svg", "Player &middot; call booth"),
        ("door_sign/03-cube.svg", "Cube &middot; focus room"),
        ("door_sign/04-braces.svg", "Braces &middot; dev room"),
        ("door_sign/05-note.svg", "Note &middot; lounge"),
    ]),
    ("Lanyards", "strap print &middot; 36 &times; 0.75 in &middot; repeating lockup, mark and "
     "hashtag along the full length", "wide", [
        ("id_badge/lanyard-navy.svg", "Navy"),
        ("id_badge/lanyard-white.svg", "White"),
    ]),
    ("Laptop stickers", "die-cut at real sizes with white border &middot; plus a US Letter "
     "kiss-cut sheet &middot; production files are transparent-background", "grid", [
        ("sticker/01-mark-circle.svg", "Mark Circle &middot; 3 in", "sticker/previews/01-mark-circle.svg"),
        ("sticker/02-hashtag-pill.svg", "Hashtag Pill &middot; 3.5 in", "sticker/previews/02-hashtag-pill.svg"),
        ("sticker/03-dev-braces.svg", "Dev Braces &middot; 3 &times; 2 in", "sticker/previews/03-dev-braces.svg"),
        ("sticker/04-php-echo.svg", "PHP Echo &middot; 4.5 in", "sticker/previews/04-php-echo.svg"),
        ("sticker/05-lockup.svg", "Lockup &middot; 4 in", "sticker/previews/05-lockup.svg"),
        ("sticker/sticker-sheet.svg", "Kiss-cut Sheet &middot; 8.5 &times; 11 in", "sticker/previews/sticker-sheet.svg"),
    ]),
    ("Tumbler wraps", "20 oz skinny tumbler &middot; 9.3 &times; 8.2 in full wrap &middot; shown "
     "on tumbler mockups; the linked files are the flat wrap", "grid", [
        ("tumbler/01-classic-white.svg", "Classic White", "tumbler/mockups/01-classic-white-mockup.svg"),
        ("tumbler/02-navy.svg", "Navy", "tumbler/mockups/02-navy-mockup.svg"),
        ("tumbler/03-icon-field.svg", "Icon Field", "tumbler/mockups/03-icon-field-mockup.svg"),
        ("tumbler/04-step-repeat.svg", "Step &amp; Repeat", "tumbler/mockups/04-step-repeat-mockup.svg"),
        ("tumbler/05-big-mark.svg", "Big Mark &middot; joins at the seam", "tumbler/mockups/05-big-mark-mockup.svg"),
    ]),
    ("Water bottles", "500 ml stainless bottle &middot; 8.5 &times; 5 in wrap band &middot; shown "
     "on bottle mockups; the linked files are the flat wrap", "grid", [
        ("water_bottle/01-classic-white.svg", "Classic White", "water_bottle/mockups/01-classic-white-mockup.svg"),
        ("water_bottle/02-navy.svg", "Navy", "water_bottle/mockups/02-navy-mockup.svg"),
        ("water_bottle/03-icon-field.svg", "Icon Field", "water_bottle/mockups/03-icon-field-mockup.svg"),
        ("water_bottle/04-step-repeat.svg", "Step &amp; Repeat", "water_bottle/mockups/04-step-repeat-mockup.svg"),
        ("water_bottle/05-big-mark.svg", "Big Mark &middot; joins at the seam", "water_bottle/mockups/05-big-mark-mockup.svg"),
    ]),
    ("Caps", "front-panel embroidery &middot; 4 &times; 2.5 in &middot; flat colors only (gradients "
     "don&rsquo;t stitch) &middot; shown on cap mockups; linked files are the flat artwork", "grid", [
        ("cap/01-mark.svg", "Mark &middot; navy cap", "cap/mockups/01-mark-mockup.svg"),
        ("cap/02-lockup.svg", "Lockup &middot; navy cap", "cap/mockups/02-lockup-mockup.svg"),
        ("cap/03-mark-white.svg", "White Mark &middot; blue cap", "cap/mockups/03-mark-white-mockup.svg"),
        ("cap/04-hashtag.svg", "Hashtag &middot; white cap", "cap/mockups/04-hashtag-mockup.svg"),
        ("cap/05-braces.svg", "Dev Braces &middot; black cap", "cap/mockups/05-braces-mockup.svg"),
    ]),
    ("Keychains", "acrylic charm &middot; ~2 in with die-cut white border and ring hole &middot; "
     "shown with ring; linked files are the flat charm artwork", "grid", [
        ("keychain/01-mark-charm.svg", "Mark Charm &middot; die-cut shape", "keychain/mockups/01-mark-charm-mockup.svg"),
        ("keychain/02-navy-square.svg", "Navy Square", "keychain/mockups/02-navy-square-mockup.svg"),
        ("keychain/03-circle-hashtag.svg", "Circle Hashtag", "keychain/mockups/03-circle-hashtag-mockup.svg"),
        ("keychain/04-braces-charm.svg", "Dev Braces", "keychain/mockups/04-braces-charm-mockup.svg"),
        ("keychain/05-spectrum-square.svg", "Spectrum Square", "keychain/mockups/05-spectrum-square-mockup.svg"),
    ]),
    ("Floor mats", "entrance mat &middot; 3 &times; 5 ft (60 &times; 36 in) &middot; bold flat color "
     "for printed carpet", "grid", [
        ("floormat/01-welcome.svg", "Welcome"),
        ("floormat/02-hello-code.svg", "PHP Welcome"),
        ("floormat/03-big-mark.svg", "Big Mark"),
        ("floormat/04-icon-field.svg", "Icon Field"),
        ("floormat/05-split-panel.svg", "Split Panel"),
    ]),
    ("Posters", "A2 &middot; 420 &times; 594 mm &middot; a five-piece series for the office walls",
     "grid", [
        ("poster/01-think-build-ship.svg", "Think Build Ship"),
        ("poster/02-while-alive.svg", "while ( alive )"),
        ("poster/03-building-blocks.svg", "Building Blocks"),
        ("poster/04-every-piece.svg", "Every Piece Matters"),
        ("poster/05-icon-grid.svg", "Icon Grid"),
    ]),
    ("Roll-up banners", "retractable stand &middot; 33 &times; 80 in &middot; message kept in the "
     "top half; bottom 8 in left clear for the cassette", "grid", [
        ("rollup_banner/01-building-blocks.svg", "Building Blocks"),
        ("rollup_banner/02-think-build-ship.svg", "Think Build Ship"),
        ("rollup_banner/03-big-mark.svg", "Big Mark"),
        ("rollup_banner/04-icon-field.svg", "Icon Field"),
        ("rollup_banner/05-what-we-build.svg", "What We Build"),
    ]),
    ("Glass decals", "frosted privacy band &middot; 12 &times; 36 in, tiles horizontally across "
     "any panel width &middot; production files are white-on-transparent (white = frost); shown "
     "here on simulated glass", "wide", [
        ("glass_decal/01-band-knockout.svg", "Band Knockout", "glass_decal/previews/01-band-knockout.svg"),
        ("glass_decal/02-icon-row.svg", "Icon Row", "glass_decal/previews/02-icon-row.svg"),
        ("glass_decal/03-step-repeat.svg", "Step &amp; Repeat", "glass_decal/previews/03-step-repeat.svg"),
        ("glass_decal/04-dot-fade.svg", "Dot Fade", "glass_decal/previews/04-dot-fade.svg"),
        ("glass_decal/05-blocks.svg", "Frost Blocks", "glass_decal/previews/05-blocks.svg"),
    ]),
    ("LinkedIn banners", "profile cover &middot; 1584 &times; 396 &middot; content kept clear of "
     "the profile-photo zone (bottom-left) &middot; each has an upload-ready PNG", "grid", [
        ("linkedin_banner/01-building-blocks.svg", "Building Blocks"),
        ("linkedin_banner/02-light.svg", "Light"),
        ("linkedin_banner/03-gradient-horizon.svg", "Gradient Horizon"),
        ("linkedin_banner/04-icon-field.svg", "Icon Field"),
        ("linkedin_banner/05-think-build-ship.svg", "Think Build Ship"),
    ]),
    ("X headers", "profile header &middot; 1500 &times; 500 &middot; content kept clear of the "
     "avatar zone (bottom-left) &middot; each has an upload-ready PNG", "grid", [
        ("x_banner/01-building-blocks.svg", "Building Blocks"),
        ("x_banner/02-light.svg", "Light"),
        ("x_banner/03-gradient-horizon.svg", "Gradient Horizon"),
        ("x_banner/04-icon-field.svg", "Icon Field"),
        ("x_banner/05-think-build-ship.svg", "Think Build Ship"),
    ]),
    ("Facebook covers", "profile cover &middot; 820 &times; 312 &middot; key content inside the "
     "mobile-safe center (phones crop the sides) &middot; each has an upload-ready PNG", "grid", [
        ("facebook_cover/01-building-blocks.svg", "Building Blocks"),
        ("facebook_cover/02-light.svg", "Light"),
        ("facebook_cover/03-gradient-horizon.svg", "Gradient Horizon"),
        ("facebook_cover/04-icon-field.svg", "Icon Field"),
        ("facebook_cover/05-think-build-ship.svg", "Think Build Ship"),
    ]),
    ("Virtual backgrounds", "Zoom / Meet &middot; 1920 &times; 1080 &middot; center kept clear for "
     "the person on camera &middot; each has an upload-ready PNG next to the SVG", "grid", [
        ("virtual_background/01-building-blocks.svg", "Building Blocks"),
        ("virtual_background/02-light.svg", "Light"),
        ("virtual_background/03-icon-field.svg", "Icon Field"),
        ("virtual_background/04-spectrum-minimal.svg", "Spectrum Minimal"),
        ("virtual_background/05-dev-dark.svg", "Dev Dark"),
    ]),
    ("Desktop wallpapers", "2560 &times; 1440 (scales to 1080p / 4K) &middot; calm all-day designs; "
     "each has a ready PNG next to the SVG", "grid", [
        ("wallpaper_desktop/01-minimal-mark.svg", "Minimal Mark"),
        ("wallpaper_desktop/02-building-blocks.svg", "Building Blocks"),
        ("wallpaper_desktop/03-gradient-horizon.svg", "Gradient Horizon"),
        ("wallpaper_desktop/04-light.svg", "Light"),
        ("wallpaper_desktop/05-code-dark.svg", "Code Dark"),
    ]),
    ("Welcome posts", "social square &middot; 1080 &times; 1080 &middot; new-team-member "
     "announcement; photo, name and role are placeholders to swap per person", "grid", [
        ("social_welcome/01-classic-navy.svg", "Classic Navy"),
        ("social_welcome/02-split-panel.svg", "Split Panel"),
        ("social_welcome/03-gradient.svg", "Gradient"),
        ("social_welcome/04-icon-field.svg", "Icon Field"),
        ("social_welcome/05-big-mark.svg", "Big Mark"),
        ("social_welcome/06-airy-white.svg", "Airy White &middot; light"),
        ("social_welcome/07-paper-card.svg", "Paper Card &middot; light"),
        ("social_welcome/08-pastel-gradient.svg", "Pastel Gradient &middot; light"),
        ("social_welcome/09-tint-confetti.svg", "Tint Confetti &middot; light"),
        ("social_welcome/10-soft-arch.svg", "Soft Arch &middot; light"),
    ]),
    ("Award crests", "one crest system, five awards &middot; 4 &times; 4 in / 1200 px with "
     "transparent background &middot; year and award names are editable text; PNGs alongside", "grid", [
        ("crest/01-best-idea.svg", "Best Idea Provider"),
        ("crest/02-bug-hunter.svg", "Bug Hunter"),
        ("crest/03-top-shipper.svg", "Top Shipper"),
        ("crest/04-customer-hero.svg", "Customer Hero"),
        ("crest/05-team-player.svg", "Team Player"),
    ]),
    ("Award profile frames", "crest-derived photo rings &middot; 1200 px, transparent center and "
     "background &middot; overlay on a winner&rsquo;s avatar; transparent PNGs alongside", "grid", [
        ("profile_frame/01-best-idea.svg", "Best Idea Provider", "profile_frame/previews/01-best-idea.svg"),
        ("profile_frame/02-bug-hunter.svg", "Bug Hunter", "profile_frame/previews/02-bug-hunter.svg"),
        ("profile_frame/03-top-shipper.svg", "Top Shipper", "profile_frame/previews/03-top-shipper.svg"),
        ("profile_frame/04-customer-hero.svg", "Customer Hero", "profile_frame/previews/04-customer-hero.svg"),
        ("profile_frame/05-team-player.svg", "Team Player", "profile_frame/previews/05-team-player.svg"),
    ]),
    ("Gumroad banners", "Plugin Customization Service &middot; 16:9 cover (1280 &times; 720) and "
     "wide strip (2010 &times; 594) &middot; each with an upload-ready PNG next to the SVG", "wide", [
        ("gumroad/customization-service-cover-16x9.svg", "Cover &middot; 16:9"),
        ("gumroad/customization-service-banner-wide.svg", "Banner &middot; wide"),
    ]),
    ("Swag bags", "print panel &middot; 10 &times; 12 in &middot; bag color shown is a preview layer", "grid", [
        ("swag_bag/01-classic-tote.svg", "Classic Tote"),
        ("swag_bag/02-navy-tote.svg", "Navy Tote"),
        ("swag_bag/03-icon-tote.svg", "Icon Field Tote"),
        ("swag_bag/04-big-mark-tote.svg", "Big Mark Tote"),
        ("swag_bag/05-statement.svg", "Statement"),
    ]),
]

merch_html = ""
for sec_title, sec_note, mode, items in MERCH:
    tiles = "\n".join(f"""
    <figure class="mini{' mini-wide' if mode == 'wide' else ''}">
      <img src="{m_uri(item[2] if len(item) > 2 else item[0])}" alt="{item[1]}">
      <figcaption><strong>{item[1]}</strong><span class="chip mono">material_design/{item[0]}</span></figcaption>
    </figure>""" for item in items)
    wrapper = f'<div class="grid">{tiles}</div>' if mode == "grid" else tiles
    merch_html += f"""
  <section class="merch">
    <h2>{sec_title}</h2>
    <p class="sec-note">{sec_note}</p>
    {wrapper}
  </section>"""

cards_html = "\n".join(f"""
<article class="card">
  <div class="card-head">
    <span class="eyebrow">{num} &middot; {place}</span>
    <h2>{title}</h2>
  </div>
  <figure><img src="{uri}" alt="{title} wallpaper design, 10.5 by 8.5 feet"></figure>
  <div class="card-body">
    <p>{desc}</p>
    <div class="specs">
      <span class="chip mono">wallpaper/{fname}</span>
      <span class="chip">126 &times; 102 in</span>
      <span class="chip">vector SVG</span>
    </div>
  </div>
</article>""" for num, place, title, fname, uri, desc in CARDS)

html = f"""<title>bPlugins Brand Kit</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Figtree:wght@400;500;600&display=swap">
<style>
  :root {{
    --bg: #FBFCFF; --surface: #FFFFFF; --text: #070127; --muted: #485781;
    --line: #DCE4F5; --accent: #146EF5; --accent-2: #FF7A00; --chip-bg: #EFF4FE;
  }}
  @media (prefers-color-scheme: dark) {{
    :root:not([data-theme="light"]) {{
      --bg: #070127; --surface: #100A38; --text: #E8EDFB; --muted: #8FA3D0;
      --line: #262055; --chip-bg: #1A1347;
    }}
  }}
  :root[data-theme="dark"] {{
    --bg: #070127; --surface: #100A38; --text: #E8EDFB; --muted: #8FA3D0;
    --line: #262055; --chip-bg: #1A1347;
  }}
  body {{
    background: var(--bg); color: var(--text);
    font-family: Figtree, "Helvetica Neue", Arial, sans-serif;
    line-height: 1.6; margin: 0; padding: 48px 24px 72px;
  }}
  .wrap {{ max-width: 980px; margin: 0 auto; }}
  header {{ display: flex; align-items: center; gap: 14px; margin-bottom: 10px; }}
  h1, h2 {{ font-family: Sora, "Helvetica Neue", Arial, sans-serif; text-wrap: balance; margin: 0; }}
  h1 {{ font-size: 1.7rem; font-weight: 700; letter-spacing: -0.01em; }}
  .lede {{ color: var(--muted); max-width: 62ch; margin: 10px 0 0; }}
  .meta {{ display: flex; flex-wrap: wrap; gap: 8px; margin: 22px 0 40px; }}
  .chip {{
    background: var(--chip-bg); border: 1px solid var(--line); border-radius: 999px;
    padding: 3px 12px; font-size: 0.82rem; color: var(--muted); white-space: nowrap;
  }}
  .chip.mono {{ font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.78rem; }}
  .swatch {{ display: inline-flex; align-items: center; gap: 7px; }}
  .swatch i {{ width: 13px; height: 13px; border-radius: 4px; display: inline-block; }}
  .card {{
    background: var(--surface); border: 1px solid var(--line); border-radius: 16px;
    overflow: hidden; margin-bottom: 40px;
  }}
  .card-head {{ padding: 22px 26px 16px; display: flex; flex-direction: column; gap: 4px; }}
  .eyebrow {{
    font-size: 0.75rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--accent);
  }}
  .card h2 {{ font-size: 1.25rem; font-weight: 600; }}
  figure {{ margin: 0; border-block: 1px solid var(--line); }}
  figure img {{ display: block; width: 100%; aspect-ratio: 126 / 102; height: auto; }}
  .card-body {{ padding: 18px 26px 24px; }}
  .card-body p {{ margin: 0 0 16px; color: var(--muted); max-width: 68ch; }}
  .specs {{ display: flex; flex-wrap: wrap; gap: 8px; }}
  .merch {{ margin-bottom: 48px; }}
  .logo-tile {{ padding: 30px 26px; }}
  .logo-tile img {{ display: block; width: 100%; height: auto; }}
  .logo-use {{ color: var(--muted); font-size: 0.8rem; }}
  .merch h2 {{ font-size: 1.25rem; font-weight: 600; }}
  .sec-note {{ color: var(--muted); font-size: 0.88rem; margin: 4px 0 18px; }}
  .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 20px; }}
  .mini {{
    margin: 0; background: var(--surface); border: 1px solid var(--line);
    border-radius: 12px; overflow: hidden;
  }}
  .mini-wide {{ margin-bottom: 20px; }}
  .mini img {{ display: block; width: 100%; height: auto; }}
  .mini figcaption {{
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    flex-wrap: wrap; padding: 10px 14px; font-size: 0.88rem;
    border-top: 1px solid var(--line);
  }}
  .notes {{
    border: 1px solid var(--line); border-radius: 16px; padding: 24px 26px;
    background: var(--surface);
  }}
  .notes h2 {{ font-size: 1.05rem; margin-bottom: 10px; }}
  .notes ul {{ margin: 0; padding-left: 20px; color: var(--muted); }}
  .notes li {{ margin-bottom: 8px; max-width: 75ch; }}
  .notes li:last-child {{ margin-bottom: 0; }}
  footer {{ margin-top: 36px; color: var(--muted); font-size: 0.85rem; }}
</style>
<div class="wrap">
  <header>{mark}<h1>bPlugins Brand Kit</h1></header>
  <p class="lede">Print-ready SVG designs for the bPlugins office and merch, all built from the
  real logo vectors and the brand palette on bplugins.com: four wall graphics at
  10.5&nbsp;ft &times; 8.5&nbsp;ft, plus mugs, envelopes, t-shirts, and swag bags at standard
  production sizes.</p>
  <div class="meta">
    <span class="chip">3 logos</span>
    <span class="chip">21 walls</span>
    <span class="chip">{sum(len(sec[3]) for sec in MERCH)} merch designs</span>
    <span class="chip swatch"><i style="background:#146EF5"></i>#146EF5</span>
    <span class="chip swatch"><i style="background:#FF7A00"></i>#FF7A00</span>
    <span class="chip swatch"><i style="background:#070127"></i>#070127</span>
    <span class="chip swatch"><i style="background:#485781"></i>#485781</span>
  </div>
  {logos_html}
  <section class="merch">
    <h2>Walls</h2>
    <p class="sec-note">10.5 ft &times; 8.5 ft &middot; files in <code>wallpaper/</code></p>
  </section>
  {cards_html}
  {merch_html}
  <section class="notes">
    <h2>Notes for the print shop</h2>
    <ul>
      <li>Physical size is declared inside each file (<strong>126 in &times; 102 in</strong>).
        Everything is vector, so the shop can rescale without any quality loss.</li>
      <li>The logo is pure outlined paths and needs no fonts. The taglines use
        Helvetica&nbsp;/&nbsp;Arial &mdash; ask the shop to confirm the font or convert those two
        text lines to outlines before printing.</li>
      <li>No bleed is included. Mural installers usually want 2&ndash;3 in of bleed per edge
        &mdash; ask what they need and it can be added to the files.</li>
      <li>T-shirt and swag bag files print on transparent backgrounds &mdash; the garment color
        shown is a separate preview layer (<code>id="shirt-preview"</code> /
        <code>id="bag-preview"</code>) the vendor deletes before printing.</li>
      <li>Merch vendors that ask for PDF, EPS, or PNG can convert these SVGs directly with no
        quality loss &mdash; everything is vector.</li>
    </ul>
  </section>
  <footer>Files live in the project at <code>wallpaper/</code> and
    <code>material_design/</code> &middot; system documentation and generators in
    <code>design_system/</code> (<code>design.md</code>) &middot; bplugins.com</footer>
</div>
"""

open(OUT, "w").write(html)
print(f"wrote {OUT} ({len(html)/1024:.0f} KB)")
