#!/usr/bin/env bash
#
# Build a deployable plugin zip at manual-deployment/section-collection.zip.
#
# This is the free wordpress.org plugin, wrapped in a top-level
# `section-collection/` folder and uploaded to wordpress.org SVN as is. It has
# no Pro or licence code: Section Collection Pro is a separate plugin built from
# its own repository (section-collection-pro).
#
# SOURCE CODE (wordpress.org guideline 4): the zip ships only the compiled build/.
# The human-readable source (src/, package.json, webpack.config.js, bin/, build-tools/)
# is in the PUBLIC repository https://github.com/bPlugins/section-collection-free,
# tagged vX.Y.Z for every release; readme.txt "Source code" links to that tag.
# So: push and tag the release BEFORE uploading the zip to SVN.
#
# ALLOWLIST: only the paths in SHIP are copied. Anything else in the repo (local
# tooling, design files, notes, secrets) can never end up in the zip by accident.
#
# SECURITY: freemius-config*.json holds the live Freemius API secret key and
# gulpfile.js is deploy tooling. Neither is on the allowlist, and the checks below
# fail the build if a secret-looking value or a forbidden file gets in anyway.
#
# Usage: npm run pluginzip   (or: npm run plugin-zip)
#
set -euo pipefail

SLUG="section-collection"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/manual-deployment"
STAGE="$OUT/$SLUG"

SHIP=(
	section-collection.php
	readme.txt
	changelog.txt
	assets
	build
	includes
	vendor
)

cd "$ROOT"
rm -rf "$STAGE" "$OUT/$SLUG.zip"
mkdir -p "$STAGE"

for p in "${SHIP[@]}"; do
	[ -e "$p" ] || { echo "✗ missing: $p" >&2; exit 1; }
done

# Copy the allowlisted paths (tar keeps the folder structure; works in Git Bash).
# *.md, *.zip, *.map and hidden files are dropped even inside the shipped folders.
tar \
	--exclude='*.md' \
	--exclude='*.zip' \
	--exclude='*.map' \
	--exclude='.*' \
	-cf - "${SHIP[@]}" | ( cd "$STAGE" && tar -xf - )

# ---- Checks: fail instead of shipping something that must not ship ----------
fail() { echo "✗ $1" >&2; rm -rf "$STAGE"; exit 1; }
if find "$STAGE" \( -name 'freemius-config*' -o -name 'gulpfile.js' -o -name '.env*' -o -name 'node_modules' \) | grep -q .; then
	fail "forbidden file in the zip (freemius-config / gulpfile / .env / node_modules)"
fi
if grep -rIlE 'sk_[A-Za-z0-9<>]{20,}' "$STAGE" >/dev/null 2>&1; then
	fail "a Freemius secret key (sk_…) is in the zip: $(grep -rIlE 'sk_[A-Za-z0-9<>]{20,}' "$STAGE" | head -3 | tr '\n' ' ')"
fi
# Source lives in the public repo (see SOURCE CODE above), not in the zip.
[ -e "$STAGE/src" ] && fail "src/ must not ship: the source is linked from readme.txt (public repo)"
grep -q "github.com/bPlugins/section-collection-free" "$STAGE/readme.txt" || fail "readme.txt \"Source code\" must link the public source repo"
# wordpress.org: no pictures or videos loaded from other servers. Default and
# preset media ship in assets/ (see src/utils/assets.js). The only remote media
# addresses allowed are in render.php lines that turn an OLD saved address
# into the bundled copy ('old' => local, or 'old' === $value).
REMOTE_MEDIA='https?://[A-Za-z0-9.-]+/[^"'"'"' )`\\]*\.(png|jpe?g|gif|webp|avif|svg|mp4|webm)|https?://(i\.pravatar\.cc|picsum\.photos|placebeard\.it|images\.unsplash\.com|plus\.unsplash\.com|source\.unsplash\.com)/'
remote_media="$(grep -rIEn "$REMOTE_MEDIA" "$STAGE/build" "$STAGE/includes" "$STAGE/vendor" "$STAGE/section-collection.php" 2>/dev/null \
	| grep -vE '\.php:[0-9]+:.*(=>|===)' \
	| grep -vE 'schemas\.wp\.org|www\.w3\.org' || true)"
if [ -n "$remote_media" ]; then
	fail "remote picture/video address in the built plugin:"$'\n'"$(echo "$remote_media" | cut -c1-220 | head -10)"
fi

# No library may load from a public CDN (wordpress.org guideline 8). Leaflet
# used to fall back to unpkg; everything is bundled now. (cdnjs is not listed:
# the bundled Ace editor carries it inside a snippet text, which never loads.)
cdn="$(grep -rIlE 'unpkg\.com|cdn\.jsdelivr\.net' "$STAGE/build" "$STAGE/includes" "$STAGE/section-collection.php" 2>/dev/null || true)"
[ -z "$cdn" ] || fail "CDN address (unpkg/jsdelivr) in the built plugin: $(echo "$cdn" | tr '\n' ' ')"

# Zip the wrapped folder. Prefer the zip CLI; fall back to PowerShell's
# Compress-Archive on Windows where zip isn't installed.
if command -v zip >/dev/null 2>&1; then
	( cd "$OUT" && zip -rqX "$SLUG.zip" "$SLUG" )
else
	# Windows Git Bash has no `zip`. Compress-Archive (PS 5.1) writes backslash
	# separators that break spec-strict consumers like Freemius, so use a small
	# .NET helper that emits forward-slash entries instead.
	stage_win="$(cygpath -w "$STAGE")"
	zip_win="$(cygpath -w "$OUT/$SLUG.zip")"
	helper_win="$(cygpath -w "$ROOT/bin/zip-fallback.ps1")"
	powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass \
		-File "$helper_win" -Stage "$stage_win" -Zip "$zip_win"
fi

rm -rf "$STAGE"

echo "✓ Created manual-deployment/$SLUG.zip  ($(du -h "$OUT/$SLUG.zip" | cut -f1))"
