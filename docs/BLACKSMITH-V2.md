# Blacksmith V2 — Module Separation and UI Redesign

Status: **COMPLETE — Wave 3.1 closed 2026-12-24 (Ver 1.1.76). Pending only: final Forge graphic assets (ChatGPT).**

## 1. Purpose

Keep Blacksmith-specific UI and forge presentation code in dedicated files so future Blacksmith work does not require searching through shared UI and generic Phaser modules. This task is a code-organization refactor only; it does not implement the Wave 3.1 visual redesign.

## 2. Source modules

### UI
- `src/ui/blacksmith.js` — Blacksmith page component, extracted from `src/ui/components.js`.
- `src/ui/App.js` — retains application-level state, persistence, operation handlers, server-authority integration, and page mounting.

### Dedicated Phaser presentation
- `src/phaser/blacksmith/BlacksmithForgeScene.js` — Blacksmith-specific Phaser scene.
- `src/phaser/blacksmith/BlacksmithForgeHost.js` — lifecycle, mount, resize, event presentation, and teardown.
- `src/phaser/blacksmith/BlacksmithForgePresentation.js` — React integration component.

### Shared / generic Phaser presentation
The existing generic modules remain available and unchanged for other features, including Crafting:
- `src/phaser/scenes/ForgePresentationScene.js`
- `src/phaser/runtime/ForgePresentationHost.js`
- `src/phaser/ui/PhaserForgePresentation.js`

## 3. Build order

`build.js` includes dedicated Blacksmith Phaser files after their shared runtime dependencies, and includes `ui/blacksmith.js` after `ui/App.js` and before `ui/components.js`.

## 4. Behavior-preservation contract

This separation must not change Refine, Enchant/Empower, Reroll, Lock/Unlock, Protection Stone rules, costs, materials, success rates, rarity limits, option pools, inventory ownership, equipped-item state, Salvage behavior, server authority, API contracts, persistence, database behavior, or Crafting behavior.

App-level handlers remain in `App.js` where they depend on application state, persistence, guards, or authoritative server operations. The dedicated Phaser scene is presentation-only and must not determine operation outcomes.

## 5. Scope boundary

This refactor does not implement the Blacksmith V2 mockup, dedicated navigation/page redesign, new layout, new animations, or new game mechanics. Those belong to the separately approved Wave 3.1 design and implementation work.

## 6. Validation required

- Run `node build.js`; never hand-edit generated `index.html`.
- Run focused Blacksmith / Forge tests and the project test suite required by `AGENTS.md`.
- Run `git diff --check`.
- Verify Crafting still references the generic Forge presentation.
- Verify no API, Worker, D1, or gameplay-rule changes were introduced.


## 7. Wave 3.1 UI redesign implementation

Blacksmith is now a dedicated full-page route from Town Hub, not a modal/overlay. The page reuses the App-level Global Currency Bar and shared GameDock.

Implemented:
- Mobile-first forge/equipped layout; two-column icon grid contains only currently equipped gear.
- No automatic gear selection; selecting gear opens the expandable Equipment Detail panel.
- Equipment Detail contains existing Enchant options, lock/unlock controls and Protection Stone toggle.
- Refine remains a separate action. The second action calls existing Enchant/Empower while an option slot is open, or existing Reroll when all slots are full.
- CSS artwork hooks and fallback forge VFX are provided for future approved art assets. No new image assets were added.
- Inventory remains reachable; Salvage remains in Inventory.

Behavior preservation: existing App-level guarded handlers and server-authoritative mutations remain unchanged. No API, Worker, D1, schema, economy, costs, success rates, material, rarity-limit, lock, reroll, Protection Stone, ownership, persistence or Salvage rules were changed. Forge animations are presentation-only.

Validation required: branch Build must run `node build.js`; focused Blacksmith/Enhancement/Phaser regression and applicable CI gates must pass. Production UI acceptance must cover mobile portrait, safe area, dock navigation, equipped selection, detail expand/collapse, Refine, Enchant, Reroll and Inventory/Salvage navigation.


## 8. Production mobile layout follow-up — Ver 1.1.61 (no version bump per Owner)
Owner screenshot identified the top Inventory shortcut, heading readability, oversized workbench, and Equipment Detail overflow.

- Removed only the Blacksmith header Inventory shortcut; bottom GameDock Inventory remains.
- Added a dark/gold panel behind the BLACKSMITH heading.
- Constrained mobile workbench height, reduced equipment tile/icon sizes, and made the equipped list independently scrollable.
- Added bounded detail expansion/collapse and an internally scrollable detail body; the page scrolls within the available viewport.
- No operation handlers, costs, materials, success rates, server/API/Worker/D1 behavior or item rules changed.

Version policy: at the Owner's explicit direction, this presentation-only follow-up retains the existing visible version `1.1.61`; no version bump is included. Branch Build run `43835342900` passed its focused regression suite, formatting check and `node build.js`; generated `index.html` was committed as `2404cd07aab9b5b6fab9ea3be64d17099254bcb6`. Battle Core parity and Admin V2 QA must pass on the generated-output commit before merge. Production visual acceptance remains pending Owner recheck.

## 9. Carry-over note from the Aura phase — transparent Phaser canvases (2026-11-19)

- `ForgePresentationHost` and `BlacksmithForgeHost` create their Phaser games with `transparent: true`, like the Hero and Battlefield games. Today the Blacksmith/Forge code uses no blend modes, so nothing is affected yet.
- Trap for new effects: Phaser's built-in `Phaser.BlendModes.ADD` is `blendFunc(ONE, DST_ALPHA)`, which is a true additive only on an OPAQUE canvas. On a transparent canvas, every additive image (sparks, glows, flashes) multiplies the colour underneath by its alpha over the WHOLE quad — black boxes around additive sprites. The Aura hit this on production (Ver 1.1.66).
- Use a registered `(ONE, ONE)` blend mode instead (`renderer.addBlendMode([gl.ONE, gl.ONE], gl.FUNC_ADD)`, registered once per WebGL renderer; see `enhancementAuraBlendAdd` in `src/phaser/presentation/EnhancementAura.js` and `PHASER-COMBAT-ARENA-V1.md` §17.10), and verify visual effects on a canvas configured exactly like the game (`transparent: true`, over a dark page), not on an opaque test canvas.


## 10. Reference-match pass — Ver 1.1.67 (2026-11-24)

Owner compared the production page with `wave3-blacksmith-mobile-reference.jpg` (low-resolution layout/colour reference only) and approved a CSS-first redesign. Presentation only: no handler, API, Worker, D1, cost, rate, material, Lock, Reroll, Protection Stone, ownership or Salvage change.

Decisions (Owner, 2026-11-24): follow the reference; **Enchant (left, purple) / Refine (right, gold)**; do CSS first and wait for the Forge art; Equipment Detail shows three placeholder option rows when nothing is selected; both action buttons stay visible but disabled until gear is selected.

Implemented:
- Header: back button + single `BLACKSMITH` title (kicker/subtitle removed) + anvil art slot at the right.
- Workbench grid `1.6fr : 1fr` (Forge ~62% / Equipped Gear ~38%); gold double frame with corner ornaments; CSS anvil with the selected item shown on it; the FORGE/REFINE/ENCHANT caption appears only while an animation plays.
- Equipped Gear: square cells, large icon, one-line name, `+N` badge top-right; slot name kept only as `aria-label`.
- Equipment Detail: starts expanded; hammer icon + arrow header; empty state = hammer, "Select equipped equipment" and three dashed placeholder rows; real options render one per row.
- Actions: always rendered, Enchant/Reroll left and Refine right, disabled until gear is selected; cost lines unchanged; action message moved above the buttons.
- Art hooks: `--bs-forge-art` and `--bs-header-art` (CSS variables on `.md-blacksmith-page`) take approved image URLs later. Needed from Graphics: painted Forge scene (no baked text), anvil header icon, 9-slice gold frame.
- Tests: new V2.1 contract test; the stale Refine-presentation source-string test in `w7b-enhance-craft-presentation.test.js` was updated to the current source spacing.
- Not changed from the spec: the page-level background gradient was left to the app shell.

Carry-over: the old `.md-blacksmith-forge-art` / `-kicker` / `-gear-slot` markup is gone; superseded CSS rules from §8 remain in `styles.js` and are overridden by the "Blacksmith V2.1" block that follows them.


## 11. Layout and popup follow-up — Ver 1.1.68 (2026-11-24)

Owner feedback after viewing production Ver 1.1.67 (presentation only; same non-change rules as §10):
- **Back button:** now uses the global `md-shared-overlay-back` style (44px, same as Guild/Inventory/Crafting); custom circle removed.
- **Equipped Gear:** icons reduced (max 34px).
- **Equipment Detail:** follows the Owner wireframe: large icon box at the left; at the right the name + level box, one row per Option slot, then a "Unique detail" row (Mythic signature text, or an empty dashed row). Empty state keeps the same layout with 4 placeholder option rows.
- **Actions never under the nav bar:** root cause was a single scroll container with a sticky dock. Now Forge/Gear/Detail live in `.md-blacksmith-scroll` (the only scrolling region) while Enchant/Refine and the dock are fixed siblings below it; the detail panel is no longer height-capped.
- **Results are popups:** Refine success/fail (with `+N → +M`), Enchant and Reroll results use the shared `md-inv2-modal-layer` / `md-inv2-popup` pattern (centred, tap OK or backdrop to close, success/fail colour). Popup waits ~0.7s after a successful action so the Forge animation is visible. The inline message bar was removed; Lock toggles are silent unless they fail.


## 12. Compact layout — Ver 1.1.69 (2026-11-24)

Owner feedback on Ver 1.1.68 screenshots (presentation only; same non-change rules as §10):
- Header art placeholder (anvil slot at the top right) removed; the `--bs-header-art` hook is gone. Only `--bs-forge-art` remains as an art hook.
- Workbench (Forge + Equipped Gear) fixed at 186px; gear cells are 42px tall with 26px icons so all three rows fit.
- Equipment Detail: small icon box (84×76) next to the name box; Option rows and the Unique detail row span the full width below and are slightly larger.
- Duplicate level fixed: `itemDisplayName` already includes `+N`, so the detail name no longer appends it (was "Skeleton Gloves +6 +6").
- The Iron / Mana Ore / Gold chip row under the detail panel was removed as duplicate currency display. Costs still appear on the Enchant/Refine buttons.


## 13. Lock checkbox and option odds — Ver 1.1.70 (2026-11-24)

Owner feedback on Ver 1.1.69 (presentation only; same non-change rules as §10):
- The name box under the icon shows the item name and **rarity only** (the enchant/stat summary was removed).
- **Lock** is a checkbox ("ล็อก") at the end of each Option row; the lock glyph prefix and the gold highlight on locked rows were removed. The server call (`onToggleLock`) is unchanged; a message appears only if toggling fails.
- Each filled Option row shows its possible value range (e.g. `2–4%`).
- An **ⓘ button** in the name box opens a popup built from the shared V2 rules (`ENHANCEMENT_V2.OPTION_DEFS` weights and `validEmpowerPool(item.type)`): the current options with each value's chance, and the option types a newly opened Enchant slot can roll (equal chance per type).
- Behaviour note surfaced by this work (verified in the Worker, `rerollEmpowerOptionValue`): **Reroll keeps every option's type and re-rolls only its value** (locked options are untouched). New option types appear only when Enchant opens an empty slot.


## 15. Local locks in the client — Ver 1.1.71 (2026-11-24)

Owner feedback on Ver 1.1.70: ticking a lock was slow, errored with "busy" when tapped quickly, and old locks were still ticked when selecting an item.
- For **V2 items** the lock checkboxes are local UI state (`lockedSlots`): no request per tick, instant response, no "busy" popup. Selecting an item always starts with every slot unlocked. Locks stay while rerolling the same item and are never saved.
- A ticked box shows a padlock (🔒) instead of the "ล็อก" text; the last unlocked slot cannot be ticked (the server also rejects locking every slot).
- The Reroll button's cost and enabled state follow the local lock count; `empower_reroll` sends `lockedIndices` (§14) with the one request. The request key includes the lock list so a retry with different locks is never confused with an earlier request.
- **Legacy (non-V2) items** keep the old server-side lock toggle and stored flags because the legacy handler does not accept `lockedIndices`.
- Requires the Worker change in §14 to be deployed first.

## 14. Request-scoped Reroll locks — server contract (2026-11-24, Worker only)

Why: every lock tick was a full authoritative `empower_lock` mutation (flush of pending snapshots, receipt, version bump, D1 batch, and a re-read of the character's items), which made ticking slow and caused "busy" errors when ticking quickly. Locks are a per-selection convenience, not game state worth persisting.

Contract (V2 items only; backward compatible):
- `mutateV2Blacksmith` with `mutation.type = "empower_reroll"` accepts an optional `lockedIndices` array (slot indices to keep).
- When present it is authoritative: every index must be an integer inside the item's slot range that points at a filled slot, otherwise `400 invalid_locked_indices` and nothing is consumed. Duplicates collapse. The server derives `lockedCount` and the Reroll cost itself (`empowerRerollCost`), still rejects "all filled slots locked" (`all_empower_slots_locked`), and ignores any lock flags stored on the item.
- After a Reroll made with `lockedIndices`, every slot is stored with `locked:false` (locks are never persisted from this path).
- When absent (older clients) the stored per-slot `locked` flags are used exactly as before, and the `empower_lock` action stays available.
- No cost, rate, option-pool or economy change.

Rollout order (important): deploy this Worker change first; only then ship the client that sends `lockedIndices` (a client that sends it to an older Worker would reroll locked slots).


## 16. Enchant value highlight and shared display helper — Ver 1.1.72 (2026-11-24)

Owner request, with palette and scope agreed in chat (presentation only; same non-change rules as §10):
- **Rule:** an option's rolled value is **blue** when it is the highest value the option can roll, **orange** when it is the lowest, and normal white otherwise. Options with a single possible value (STR/VIT/AGI/DEX/LUK +1) are never highlighted. Unknown keys, values outside the table and legacy (non-V2) items are never highlighted.
- **Palette B:** max `#8FA8FF` (periwinkle, leans violet so it does not read as the Inventory compare "improved" cyan `#71e8ff` or the Rare rarity blue), min `#FF8F3A` (ember orange, away from the compare "worse" red), normal = game ink `#F3EEFF`. Both highlights get a light glow. Colours live in one place: `--enchant-max/-min` (+ `-glow`) on `.md-root`, classes `.md-enchant-val(.max|.min)`.
- **Format:** `✨ 4% Crit Dmg`; no `+` prefix, `%` on percent stats (`atkPct, defPct, hpPct, mpPct, dodgeChance, critChance, critDamage, dropBonus`), names from `OPTION_DEFS` (so "Crit Dmg", "ATK" everywhere).
- **Where:** Blacksmith option rows and the ⓘ odds popup (each possible value is tiered; the range hint is written with its unit), Inventory "ENCHANT OPTIONS" list, and the equipped-item option chips. The Inventory compare panel is **not** highlighted (its blue/red already mean better/worse); it only shares the percent-key list. Signed deltas there keep their `+`.
- **Shared code:** `src/systems/enchantDisplay.js` (`ENCHANT_DISPLAY`: `isPercentKey`, `valueText`, `labelOf`, `rangeOf`, `rangeText`, `tierFor`, `tierOf`; reads `ENHANCEMENT_V2.OPTION_DEFS`, the table the Worker rolls from) is loaded right after `enhancementV2.js`; `enchantValueNode()` in `components.js` renders the value for both screens. Table-driven tests: `tests/enchant-display.test.js`.


## 17. Pending hammer and auto-closing result popup — Ver 1.1.73 (2026-11-24)

Owner decisions (2026-11-24; presentation only, same non-change rules as §10):
- **Result popup auto-close:** a resolved outcome (Refine success *or* a failed roll, Enchant, Reroll) closes by itself after **1 second**; tapping closes it immediately. A rejected or unavailable result (not enough materials/gold, server error, no response, busy) **stays** until "ตกลง".
- **Hammer while waiting:** pressing Refine, Enchant or Reroll starts a neutral hammer-strike loop at once (hammer swings onto the item, sparks and a tiny shake on impact; spark colours differ per action). It carries **no outcome**: the success/fail presentation still starts only from the resolved authoritative result. The loop lasts at least ~0.7 s so a fast server does not flicker; on a rejected/failed request it stops and fades with no outcome animation.
- **Where:** `BlacksmithForgeScene.setPending(kind)` (+ `BlacksmithForgeHost.setPending`, `PhaserBlacksmithForgePresentation` prop `pending`). The Phaser layer is mounted as soon as an item is selected so the first press is smooth; idle it is invisible (alpha 0) and fades out ~0.9 s after a resolved animation. CSS fallback: `.md-blacksmith-forge.is-pending` bounces the item. `prefers-reduced-motion`: still hammer, no loop/bounce.
- Buttons are disabled while a request is pending. The hammer is still the emoji glyph; swap in real art with the Graphics assets later.
- Tests: `tests/blacksmith-pending-forge.test.js` (scene state machine with a stub Phaser + page contract).


## 18. Fix: forge layout, failed-roll popup and reduced motion — Ver 1.1.74 (2026-11-24)

Owner report on Ver 1.1.73: the hammer did not move and the popup of a failed Refine did not close by itself. Root causes (reproduced by mounting the real `BlacksmithPage` from the built bundle in headless Chromium with Phaser 3.90):
- **Layout:** `PhaserBlacksmithForgePresentation` set inline `position:relative; height:96px`, which overrode the forge CSS (`position:absolute; inset:0`). The Phaser box became a 96px in-flow block that pushed the anvil to the top of the forge and put the hammer in the wrong place. Now the size lives in CSS (`.md-forge-phaser-presentation`, overlay rule uses `width/height:100%`) and the component has no inline style.
- **Failed roll = resolved outcome:** the client returns `{ ok:false, result, message }` for a failed Refine roll (and for protection/downgrade). The 1s auto-close, the 0.7s popup delay and the minimum hammer time checked `ok` only. A shared `isResolved(kind, res)` now treats `ok` **or** a Refine result with `levelAfter` as resolved; rejections (`{ ok:false, message }` with no result: not enough Gold/materials, server error, busy, no response) still stay until confirmed.
- **Reduced motion:** with the OS setting "Reduce Motion" on, the hammer was frozen. It now keeps a small, slow swing (no sparks, no camera shake).
- Verification timeline (real page, simulated latency 1.5s): hammer moving from ~0.1s; failed/successful outcome popup appears and closes ~1s later; rejected request popup stays.

## 19. Fix: Reroll on crafted gear, fixed-value options — Ver 1.1.75 (2026-12-24)

- **Cause:** the client built `requestId` as `w3:<action>:<itemId>:<uuid>`. Crafted item ids are 75 characters, so a Reroll id was 130 and the Worker (limit 128) answered `missing_request_id`. The id is now `w3:<action>:<uuid>`; the Worker limit is unchanged.
- **Owner rule:** Reroll is blocked when every filled, unlocked slot has a single possible value (STR/VIT/AGI/DEX/LUK). The button is disabled and the Worker answers `400 no_rerollable_option` before spending anything. One rollable unlocked slot allows the Reroll at the unchanged price. Shared check: `hasRerollableSlot`.
- **Fixed-value rows (Owner rule):** greyed out, no Lock checkbox, never rerolled, and not counted in `lockedCount` (no lock surcharge). At least one rollable slot must stay unlocked. They still count in `filledCount`, so the base price is unchanged.
- **Verification:** automated tests in `tests/enhancement-v2-api.test.js`; production check pending.

## 20. Reroll always changes the value — Ver 1.1.76 (2026-12-24)

- **Owner rule:** every unlocked, rollable option gets a value different from its current one (higher or lower). The current value is removed from the pool and the remaining weights keep their ratio.
- **Effect:** options with two values (Crit 1/2%) alternate on every Reroll. Enchant (opening a slot) odds are unchanged; costs are unchanged.
- **Art hand-off:** the CSS art hook `--bs-forge-art` is ready for the approved Forge image; anvil header icon and gold frame assets are still to come.
