# Pro Blocks — Freemius Monetization Plan (Section Collection)

Goal: sell **individual pro sections** à-la-carte *and* an **all-access Premium** that unlocks every pro section (including ones added later). A new dashboard page **"Pro Blocks"** lets users buy one section or subscribe to Premium.

---

## TL;DR — Recommendation

**Go with your Option 2: Section Collection is one Freemius *product* (the free plugin), and each pro section is a Freemius *add-on*.** Add an all-access **Membership** plan on top.

- **À-la-carte** → each pro section = an add-on with its own license + checkout.
- **All-access** → a **Membership** (a bundle plan flagged as *membership*) that includes all add-ons and **auto-includes future pro sections**.
- Do **not** use Option 1 (each block as an independent store product). It loses the native add-on marketplace/host relationship and makes "all blocks" awkward — add-ons do everything Option 1 does, but integrated.

Why this is forced: **Freemius licenses are per-product.** Selling "one block" means that block must be its own sellable unit (an add-on). Plan-based code gating (`@fs_premium_only`) only creates *tiers*, it can't sell a single feature à-la-carte.

---

## Option 1 vs Option 2

| | **Option 1** — store + each block a standalone product | **Option 2 (recommended)** — Section Collection product + blocks as add-ons |
|---|---|---|
| À-la-carte single-block sale | ✅ (each is its own product) | ✅ (each add-on has its own license) |
| All-access "buy once, get all" | ⚠️ via a bundle of unrelated products | ✅ native **Membership** (dynamic, auto-includes new sections) |
| Native WP-admin marketplace tab | ❌ none | ✅ "Add-Ons" marketplace from the parent SDK (`has_addons`) |
| Parent ↔ child relationship | ❌ blocks aren't tied to the host | ✅ add-ons belong to Section Collection; `get_addons()` lists them |
| One license activates everything | ❌ hard | ✅ `bundle_license_auto_activation` → one key unlocks all |
| Maintenance | ❌ N fully-independent products | ⚠️ N add-ons, but with a shared host + release tooling |
| Freemius's own guidance | — | Freemius *does* warn the add-ons model adds overhead — real, but it's the only model that satisfies "buy one block" |

---

## Recommended architecture

```
Section Collection            ← free plugin on wordpress.org (the PARENT product, has_addons = true)
├─ Pro Section: "Lead Quiz"        ← add-on  (own license, own checkout, own price)
├─ Pro Section: "ROI Calculator"   ← add-on
├─ Pro Section: …                  ← add-on
│
└─ Premium (All-Access)        ← a MEMBERSHIP plan that bundles every add-on
                                  (dynamic: new pro add-ons are auto-granted to members)
```

- **Parent**: `fs_dynamic_init([... 'has_addons' => true ...])` in `section-collection.php`. This adds the "Add-Ons" marketplace submenu and the `$fs->get_addons()` API.
- **Each pro section**: created under the parent's *Add-Ons* in the Freemius dashboard, with monthly/annual/lifetime pricing.
- **Premium**: a bundle plan with the **Membership** toggle ON, and SDK option `'bundle_license_auto_activation' => true` so a single Premium key activates every add-on automatically. Membership (not a static bundle) is the key choice — *bundles freeze the product list at purchase time; memberships keep granting access to newly added sections.*

### Gating (host side)
A pro section runs only if the user can use it:
```php
// Pseudocode helper in the host plugin.
function bpsc_can_use_section( $addon_id ) {
    if ( ! function_exists( 'bpsc_fs' ) ) return false;
    $fs = bpsc_fs();
    // True if they bought this add-on OR hold the all-access Premium membership
    // (Freemius resolves membership/bundle coverage to the add-on's license).
    $addon = $fs->get_addon_instance( $addon_id );
    return $addon && $addon->can_use_premium_code(); // i.e. has a valid license (direct or via membership)
}
```
Exact method names (`get_addon_instance`, `can_use_premium_code`, `is_paying`, `has_active_valid_license`) get finalized against the SDK during build.

---

## The one real decision: how a pro section is *delivered*

| | **A) True separate add-on plugins** | **B) One "Pro" pack, license-gated** (recommended default) |
|---|---|---|
| What the user downloads | the individual block plugin (literal "download the block") | the Section Collection Pro pack once; licenses unlock which blocks run |
| Fidelity to "download the block" | exact | "download" becomes "unlock" |
| Build impact | **High** — each section's `editorScript` today is `file:../index.js` (the *shared* bundle), so every add-on would need its own self-contained editor build | **Low** — pro code ships in one pack; a `bpsc_can_use_section()` check enables each block |
| Maintenance | N deployable plugins | 1 pro codebase + N Freemius add-on *listings* (licensing only) |

**Recommended: B**, with add-ons used purely as the *licensing + checkout + marketplace* layer. You still sell each block individually (its own add-on/license), but you ship and maintain one Pro pack and gate per block. If you specifically need literal per-block zips, we add a small release script that generates a thin add-on plugin per section from the existing `build/<section>/` output (and gives each its own editor entry).

---

## "Pro Blocks" dashboard page (what we'll build next)

Data (PHP → React, via the dashboard `data-info` or a small REST/AJAX endpoint):
- `isPremiumMember` — does the user hold the all-access membership?
- `proSections[]` — for each pro add-on: `{ id, title, priceLabel, owned, checkout:{product_id, plan_id, public_key} }` (from `$fs->get_addons()` + per-add-on license checks).

UI:
- **Top banner** — "Unlock everything with Premium" → opens the **membership** checkout. Hidden once `isPremiumMember`.
- **Grid of pro section cards** — each shows the section preview + one of:
  - **Owned ✓ / Active** (license present, directly or via membership),
  - **Buy $X** → opens that add-on's checkout,
  - locked state with price.
- Reuse the components the dashboard already ships: **`bpl-tools/Admin/FSCheckoutButton`** (`freemius={ product_id, plan_id, public_key }`) for both the per-section "Buy" and the Premium CTA, and **`FSCheckoutForm`** if we want inline checkout. (These are the same building blocks the Pricing page already uses.)

This fits the existing dashboard cleanly: it already passes a `freemius` object and has Pricing/Feature-Comparison wired.

---

## Setup checklist

**In the Freemius dashboard**
1. Create/confirm the **Section Collection** product; copy its `id` + `public_key`.
2. Enable add-ons on the product; under **Add-Ons**, create one add-on per pro section (pricing: monthly/annual/lifetime).
3. Create a **Premium** plan/bundle including all add-ons; turn ON the **Membership** toggle.
4. Per add-on + the Premium bundle: "Release plans to users" + "Show in WP Admin Add-Ons marketplace".

**In `section-collection.php` (SDK)**
1. Bundle the Freemius SDK (copy `freemius/` like b-blocks) and `fs_dynamic_init([... 'has_addons' => true, 'bundle_license_auto_activation' => true, 'menu' => [ 'slug' => 'section-collection' ] ...])`.
2. Add `bpsc_can_use_section()` and gate each pro section's `register_block_type()` + its editor availability with it.
3. Expose the pro-sections + ownership data to the dashboard for the **Pro Blocks** page.

---

## Decisions for you
1. **Delivery model A or B above?** (Recommend B — sell per block, ship one Pro pack, gate by license.)
2. **Which sections are "Pro"?** (We'll mark them in the catalog + Freemius.)
3. **Premium = Membership** (auto-includes future pro sections) — confirm that's the intent (recommended yes).

> Research sources: Freemius docs on Selling Add-Ons/Extensions, Selling Bundles & Memberships, and Software Licensing (see chat for links).
</content>
