j# Cinematic Expanding Panels Showcase — demo image hand-off

`bpsc/expanding-panels-showcase-section` ships with **no bundled/embedded
images** — every `panels[].backgroundImage` default is `{}` (empty). Without
an uploaded image each panel renders a polished placeholder: a diagonal tint
of the panel's own `accentColor` with its icon centred large, so the block
looks intentional out of the box.

If you want the demo site (or your own site) to show real photography behind
each panel, please provide **5 hosted images** (one per default panel) and
send back the URLs — nothing gets inlined as a data-URI or bundled into the
plugin.

## Specs

- **Count:** 5 (one per the default `panels` entries: Design, Build, Grow,
  Support, Scale)
- **Aspect / crop:** subject should read well cropped both wide (full-bleed
  row, `styleDefault`/`styleTwo`) and tall (`styleFour`, portrait). A
  roughly **3:4 to 4:5** portrait-leaning photo crops most safely across
  every preset.
- **Width:** ~1600px on the long edge
- **Format:** JPG or WebP
- **Mood:** each panel's `accentColor` hints at a theme — cool indigo/violet
  (Design), blue (Build), sky blue (Grow), amber (Support), green (Scale) —j
  though any cohesive, moody/editorial photography works since every preset
  layers a gradient scrim over the image for text readability.

## After you send the URLs

Paste each hosted URL into the corresponding panel's **"Panel image
(optional, hosted URL)"** field in the block's Inspector (General → Panels →
the per-panel `ItemsPanel` row) — no rebuild needed, it's a runtime block
attribute.
