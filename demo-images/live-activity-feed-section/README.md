# Live Activity Proof Feed — demo avatar hand-off

The block ships with **zero bundled/embedded images** — every seed event in
`block.json` defaults `avatarImage` to `{}` (empty) and falls back to a
bundled inline-SVG icon via `IconLibrary`. This keeps the plugin fully
functional out of the box with no external media dependency.

If you want the live demo site to show real photo avatars instead of icons,
host 4-6 square headshot images yourself and paste the resulting URLs into
each event's "Avatar image (optional — overrides icon)" field
(`InlineDetailMediaUpload` in the block Inspector → General → Events panel).

Suggested specs:
- Square aspect ratio, ~160×160px (displayed as a small circle, so tight
  crops on the face work best).
- JPG or WebP, optimized for web (a few KB each).
- 4-6 distinct people/avatars to match the sample events (Alex Johnson,
  Priya Nair, Marco Rossi, Sara Kim, plus any custom events you add).

Nothing in this folder is referenced by the plugin's source or build output —
it exists only as a hand-off note for whoever prepares the demo content.
