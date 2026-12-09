# Leaflet (bundled locally)

The Map Section block uses [Leaflet](https://leafletjs.com/) 1.9.4. WordPress.org
does not allow plugins to load scripts or styles from a remote CDN, so Leaflet
is bundled here and enqueued from the plugin instead of unpkg.

## Required files

- `leaflet.js`
- `leaflet.css`
- `images/` (marker + layer icons referenced by `leaflet.css`)

## How to (re)generate

From the plugin root, run:

```
npm run bundle:leaflet
```

This downloads Leaflet 1.9.4 into this folder using Node's built-in HTTPS
client (no extra dependencies). It is also run automatically as part of
`npm run build` and `npm run bundle`.

These files MUST be present in the released zip — without them the Map Section
block cannot render.
