# ThornieDungeons — Active Development Roadmap V3

Visible game version Ver 1.1.74

Status: **ACTIVE-PLANNING — Ver 1.1.1 RELEASED 2026-10-21; WAVE 1 COMPLETE; WAVE 1 PREP (Client Systems V1) contract awaiting Owner approval**

This is the successor roadmap after the completed historical W0-W9R and Gameplay WAVE 1-7 roadmap. Historical numbering is not reused here.

## 1. Baseline

- Historical roadmap: `ACTIVE-DEVELOPMENT-ROADMAP-V1.md` — COMPLETE / HISTORICAL.
- New Wave numbering begins only after the pre-V1.1.0 release gate below is complete.
- Production remains the primary acceptance target unless a task explicitly requires another environment.
- Existing Battle Core, Arena, Dungeon V2, Reward V2, Pet, Social, Admin and economy authority remain unchanged unless a future Wave explicitly approves a contract change.
- Enhancement Aura presentation phase (Ver 1.1.47–1.1.66) — **CLOSED 2026-11-19**, Owner-accepted on production; final state, tuning table and decision log: `PHASER-COMBAT-ARENA-V1.md` §17.

## 2. PRE-V1.1.0 RELEASE GATE — MUST COMPLETE FIRST

This gate is not numbered as a new gameplay Wave.

### Gate A — Dungeon Cloud Sync checkpoint hotfix
**Status: COMPLETE / PRODUCTION VERIFIED**

- PR #75 merged to Production at `26ea4e4a5eb5491de1e37ae28d5e0a3c713ffc88`.
- Production root cause confirmed as client producer/state identity drift causing `enemy_id_not_authorized`.
- Server-issued enemy `instanceId` remains authoritative; Worker validation was not weakened.
- Focused/full regression, Battle Core parity, API/Frontend deploy, Production smoke test, and branch cleanup passed.
- Reusable Production-tail lessons promoted into `PRODUCTION-DIAGNOSTIC-LOGGING-V1.md`.

### Gate B — Current UI Fix Batch
**Status: COMPLETE / PRODUCTION VERIFIED**

Complete the already-approved UI debt batch:
- shared Global Currency Bar and detailed currency view;
- Arena mobile header cleanup;
- fixed shared bottom navigation / safe area;
- Arena History Attack/Defense semantics;
- Refresh cooldown countdown on the Refresh button;
- Milestone current/target progress;
- Arena Setup final custom selectors/presentation, including Pet presentation when G13 assets are available;
- Character > Skills crash root-cause fix;
- unified detailed sanitized runtime error popup.

Do not silently expand this batch into unrelated gameplay redesign.

Implementation note (`Ver 1.0.41`): the batch remains frontend/runtime-only. G13 Pet Avatar
assets were not available (0/8), so Arena Setup intentionally uses the existing catalog emoji
fallback; Battle, reward/economy, API/Worker, database and authoritative player-data contracts
remain unchanged. Source commit `1f177f8f5ffa2dbc9b9709173149a3c84390a7e1` deployed through
Frontend Production workflow run `37203018480`; focused regression (67/67), full Node regression
(557/557), build/syntax/diff checks and anonymous Production shell/asset/console smoke all passed.

### Gate B.5 — Accessory V2 Completion
**Status: COMPLETE / PRODUCTION VERIFIED**
**Risk: HIGH — reward/inventory authority; branch + QA completed**
**Contract:** `ACCESSORY-V2-COMPLETION.md`
**Implementation:** PR #102 merged `7adff7428761b4ce90cc798518a64c33d26d3d7b`; documentation reconciliation PR #105 merged `230d6b5fd3a1af255344abc2e962ff40b35f3213`.
**Risk: HIGH — reward/inventory authority; branch + QA required**
**Contract:** `ACCESSORY-V2-COMPLETION.md`

Complete and replace the unfinished generic Accessory path before Ver 1.1.0:
- five Tier identities: Adventurer Charm / Bronze Amulet / Enchanted Amulet / Platinum Talisman / Dragonheart Amulet;
- Accessory base stat is flat HP; no Crit/Dodge/Crit Damage base roll;
- base Rare HP by Tier: T1 40 / T2 52 / T3 68 / T4 88 / T5 114; existing rarity multipliers apply;
- Refine +0..+10 increases flat HP using the existing +6% per level equipment rule and existing success/economy/protection rules;
- player-facing terminology: legacy Enhance → **Refine**, legacy Empower → **Enchant**; internal compatibility fields may remain unchanged for this gate;
- Enchant pool: HP%, MP%, Crit Chance, Crit Damage, Dodge, STR, VIT, AGI, DEX, LUK; duplicate option types remain allowed;
- Elite-floor Accessory roll 2%; Chapter Boss Accessory roll 3%; these are separate from generic equipment rolls; Normal monsters do not drop Accessory;
- every Chapter Boss First Clear awards one Elite Accessory at the floor's Tier, with a newly generated independent Enchant roll; repeated Tier rewards are intentional;
- no random Mythic Accessory and no normal Main Shop Accessory sale in this gate;
- normal V2 Salvage applies; Refine/Enchant costs are not refunded;
- no Production-owned Accessory migration/audit is required for this cutover by Project Lead decision; replace the unfinished old placeholder path directly;
- Inventory/Compare/Blacksmith must present HP/Refine separately from Enchant options;
- production icons are required for all five Tier identities; no wearable Hero accessory sprite is required.

Do not weaken server reward/inventory authority or silently redesign unrelated Reward V2 economy.

### Gate C — Ver 1.1.0 Release Acceptance
**Status: COMPLETE — Owner approved C8 and Ver 1.1.0 shipped 2026-10-20 (`01bb4e2`)**
**Risk: RELEASE GATE — no new gameplay authority intended**

Gate C is the final acceptance gate before declaring the pre-V1.1.0 release complete. It verifies the current Production state as a whole, with special attention to the systems changed during Gates A/B/B.5 and the approved Dungeon V2 Skill/Event work.

#### C1 — Release baseline / source integrity
- Verify latest remote `main` SHA before testing.
- Verify working tree is clean and no unapproved work is mixed into the release.
- Confirm Gate A, Gate B, Gate B.5 and approved Dungeon V2 Skill/Event work are present on `main`.
- Confirm no unresolved P0/P1 blocker or critical regression is known.
- Reconcile roadmap / `PROJECT-INDEX.md` statuses and consolidate scattered Arena V2 docs (doc-only).
- Owner confirms repository/credential hygiene (access tokens, repo visibility) before release.

#### C2 — Build / generated frontend integrity
- Run `node build.js`.
- Verify generated `index.html` is deterministic/current.
- Run `git diff --exit-code -- index.html`.
- Run `git diff --check`.
- Verify frontend syntax/build output and required production assets.

#### C3 — Automated regression gate
Run focused regression for Battle Core / Battle Result / checkpoint, Dungeon Floor / Monster Skills / Boss Phase + Enrage, Dungeon Event Floor, Accessory V2, Inventory/Equipment/Compare/Shop/Sell, Arena/shared navigation/runtime errors, and relevant Admin/Auth/Security suites. Run the broader Node regression suite where practical and record exact pass/fail counts; never claim full-suite green unless the complete suite passes. Known baseline to resolve first: the full suite failed on `main` `c41fb15` (test database lacked `item_provenance` / `item_ownership_events` after per-request DDL removal, plus stale source-regex tests for the old battle-end flow); fix/confirm before counting C3 as passed. Also verify Production D1 contains both tables.

#### C4 — Dungeon Production acceptance
- Verify Normal / Elite / Boss encounter selection.
- Verify Monster/Boss skill name, effect and damage.
- Verify Poison / Stun / Armor Break / DEF Up.
- Verify Boss Phase / Enrage.
- Verify Event Floor display and active Event behavior.
- Verify Manual result plus Skip/checkpoint parity and existing Auto paths.
- Verify Event does not create an extra battle or convert Normal to Elite.

#### C5 — Accessory / Inventory Production acceptance
- Verify all five Accessory identities.
- Verify flat HP is separate from Enchant options.
- Verify Refine / Enchant terminology and item detail/compare mobile layout.
- Verify acquisition/drop presentation and no regression to capacity, salvage, Shop/Sell.

#### C6 — Shared mobile/UI acceptance
Verify Login/bootstrap/loading, Global Currency/navigation, bottom-nav safe area, Arena header/setup/history, Character Skills, Dungeon Floor/Battle, Inventory/Equipment/Compare, runtime error popup, and iPhone/mobile scrolling, overlays, selectors and touch targets. Include a read-only audit of other overlays whose header scrolls away (fix only if broken; full overlay migration belongs to Client Systems PR-D).

#### C7 — Production smoke / deployment evidence
- Verify deployed frontend/API versions and workflow success.
- Run anonymous/normal-user Production smoke checks.
- Verify critical R2 assets and generated frontend.
- Verify no console/runtime error in the smoke path.
- Record deployment workflow/run IDs and final Production SHA.
- Record the missing W5.5 Security Hardening post-merge Production verification.
- Review open security follow-ups in the Owner's confidential plan; each is either fixed, or explicitly accepted as a known issue by the Owner at C8.

#### Gate C evidence record (2026-10-10, `main` `a0469e5`)

| Check | Result |
| --- | --- |
| C1 baseline | `main` clean; no unmerged required work |
| C2 build | `node build.js` 63 modules; `index.html` regenerated with no diff; `git diff --check` clean |
| C3 regression | full suite 649/649 on repeated separate runs (20 consecutive runs 640/640 on `a16cb3e`; 5 runs 649/649 on the final defeat-log branch); Production D1 has `item_provenance` and `item_ownership_events` |
| C4 Dungeon | Owner production test passed after fixes below |
| C5 Accessory/Inventory | Owner production test passed |
| C6 Mobile/UI | Owner production test passed |
| C7 smoke | Deploy API / Deploy Frontend / Battle Core parity succeeded on `5513f3c`; Deploy Frontend succeeded on `a0469e5`; Sync R2 asset manifest repaired (PR #113) and scheduled run succeeded |

#### Gate C re-check record (2026-10-19, `main` `67665e8`)

| Check | Result |
| --- | --- |
| C2 build | `node build.js` regenerated `index.html`; committed `index.html` had a stale `application-version` meta (1.0.54 vs head.html 1.0.63) and was rebuilt/committed; `git diff --check` clean |
| C3 regression | full suite 705/705 PASS (`node --test tests/*.test.js`), 0 fail / 0 skipped |
| C7 smoke | Production frontend serves `application-version` 1.0.63 and login loads (Owner confirmed); Deploy Frontend failed on `67665e8`/`ef49e75` because the workflow hardcoded version 1.0.54, fixed in `b6ae36e` and Deploy Frontend run `39196886302` succeeded; Deploy API last succeeded on `07d513c` (no Worker/migration change since `902287d`); Sync R2 asset manifest scheduled runs succeeding |
| C7 D1 | Production D1 `d1_migrations` latest = `0030_shop_timed_stock.sql`; tables `item_provenance`, `item_ownership_events`, `character_shop_offers`, `admin_sessions`, `admin_users`, `admin_audit_log`, `arena_match_actions` present |
| W5.5 (code + tests) | focused security/auth suites 56/56 PASS (`w5-5-security-hardening`, `admin-v2-auth`, `auth-v2`, `raid-arena-auth-contract`, `save-reliability`, `auth-gameplay-callers`, `auth-client`); `verifyAdminKey` is exported only and not used by any route; CORS echoes only allow-listed origins |
| W5.5 (D1) | `auth_sessions`/`admin_sessions` store `token_hash` only; all 15 players have `password_hash`; 0 active admin sessions. Known issue accepted by Owner: 2 players still hold a legacy `players.password` value (kept per LOGIN-AUTH-V2 lazy-migration policy, not touched) |
| W5.5 (live HTTP probes) | NOT RUN: Owner cannot run terminal probes and the assistant's fetch got 401 on every GET to the API (non-browser client, inconclusive). Accepted by Owner as a limitation; W5.5 recorded PASS on code + 56/56 tests + D1 |
| C8 | Owner approved release to Ver 1.1.0 on 2026-10-20 |

Fixes made inside Gate C: test determinism for Event Floor rewards (PR #109, #110); Raid Wing pre-rolled Enchant options, Boss Enrage battle log, Dungeon monster pool by floor with fixed bosses and resume-safe legacy checkpoints (PR #112, contract in `DUNGEON-FLOOR-V1.md` section 7); `Sync R2 asset manifest` jq argument-limit failure (PR #113); full battle log on the Defeat screen (PR #114).

Open before C8 approval:
- Owner confirmed on 2026-10-19 that a newly issued Raid Wing arrives with Enchant options on Production. This C8 acceptance item is complete; overall Gate C remains IN PROGRESS until focused regression/build checks, Production smoke, W5.5 post-merge security verification, and final release approval are complete.

Known non-blocking issues accepted for Ver 1.1.0:
- Raid Wings issued before the fix may still have empty Enchant slots; no data repair scheduled (Production data is test data).
- Open security follow-ups are tracked privately by the Owner and are accepted or scheduled there; they are intentionally not detailed in this public repository.

#### C8 — Release decision
Gate C passes only when mandatory focused tests, build/generated-file/diff checks and Production smoke pass; no P0/P1 blocker or critical regression remains; non-blocking known issues are recorded; and Owner approves the release/version bump.

Only after C8 approval: bump visible version to **Ver 1.1.0**, build again, deploy Production, perform final post-deploy smoke, clean merged work branches, remove dead shop code (`generateShopStock` / `shopBuyPrice` if unused), review `docs/hero-v5-*` review-image folders and one-off workflows (delete only after confirmation), and mark Gate C + pre-V1.1.0 **COMPLETE / PRODUCTION VERIFIED**.

**Out of scope for Gate C:** new gameplay design, Global Loading, Player Information Center, Admin V2 expansion, Shop/Diamond monetization, Pet Gacha redesign, Market, and Offline/AFK Loot.


## 3. NEW ROADMAP — FRESH NUMBERING

The successor roadmap starts here, after Ver 1.1.0 gate acceptance.

### WAVE 1 PREP — Client Systems V1
**Status: COMPLETE — PR-C / PR-B / PR-A merged; PR-D shared overlay shell implemented for Ver 1.1.15**
**Risk: MEDIUM-HIGH — touches many client flows; no server contract or economy change**

One PR per component, in order, each stopping for Owner approval: PR-C Error catalog (code → Thai message) → PR-B API client policy table (timeout/retry/dedupe/session handling) → PR-A Server Operation Manager (requestId reuse on retry, optimistic/rollback, per-character queue, lock registry) → PR-D Overlay shell (migrate Inventory/Craft/Mail/Guild one per commit). Boundary with WAVE 1: Global Loading = full-screen blocking only; Server Operation Manager = inline pending; never both for one action. Contract doc: `CLIENT-SYSTEMS-V1.md` (to be written).

### WAVE 1 — Global Loading System V1
**Status: COMPLETE — shipped 2026-10-20/21: #125 (core + overlay + Character Select), #126 (all targets, stuck-load Retry + server probe, GET timeout), #127 (dungeon overlay held until Phaser ready, battle result confirmation incl. flee, Arena tab cache), #128 (Ver 1.1.1 follow-ups: mailbox delete, Arena/Shop refresh, pet gacha; inventory Sort order remembered)**
**Risk: MEDIUM**
**Contract:** `GLOBAL-LOADING-SYSTEM-V1.md`

Implement the shared App-level loading manager/overlay:
- token/reference-counted ownership;
- delayed show and minimum-visible behavior;
- indeterminate mode for unknown waits;
- determinate progress only from real measurable counts;
- major bootstrap/Dungeon/Arena/Phaser preload/restore transitions;
- background autosave must not become an unnecessary full-screen blocker;
- loading failure releases ownership before detailed error UI;
- no gameplay/save/API authority changes;
- includes Client Systems PR-E (loading task registry: register/complete/fail for assets/manifest, login, hydrate, scene change).

Graphics dependency: G14 Global Loading Presentation Pack may provide the shared Dungeon Gate/rune visual identity, with a functional lightweight fallback.

### WAVE 1.5 — Player Information Center
**Status: COMPLETE — PR A+B+D (structure, announcements, policy drafts) Ver 1.1.5–1.1.7; PR C (Game Guide, 10 topics, audited numbers) Ver 1.1.8**
**Risk: MEDIUM — player-facing information/UI; no gameplay authority change intended**

Add a shared player-facing information center under Settings after Ver 1.1.0 and Global Loading V1:
- **Announcements** — latest update, curated Ver 1.0.x/1.1.0+ version history, and a public roadmap with Completed / In Development / Planned states;
- **Game Guide / Help** — player-readable rules and authoritative gameplay information such as drop rates, Refine success, Enchant rolls, stats/caps, CC/Boss behavior, Set bonuses, Dungeon/Arena/Raid/Pet rules and other decision-relevant mechanics;
- **Terms of Service**, **Privacy Policy**, **Fair Play / Community Rules**, and **Purchase & Refund Policy** content routes/structure;
- **Account & Data**, **Support / Contact**, and **Credits / Licenses** information;
- version / effective date / last-updated metadata for policy/content documents;
- section/deep-link support so future context-help actions can open the relevant Guide topic directly.

Content rules:
- Game Guide values must be audited from the current Production implementation plus current authoritative contracts when W1.5 is implemented; do not populate balance numbers from memory or stale historical docs.
- Public roadmap/announcements are curated for players. Do not expose internal security, anti-cheat, migration, server-validation, QA-gate or exploit-sensitive implementation details.
- Announcement history for Ver 1.0.x must be reconstructed from Git/release/docs evidence rather than guessed.
- Keep information data-driven and separate from presentation so balance/release content can be updated without redesigning the UI.
- A gameplay/balance release that changes player-relevant documented behavior must review/update Help and Announcement content in the same release.
- Legal/policy drafts must describe the services/data/providers actually in use at implementation time. Live real-money monetization remains blocked until a separately approved Legal & Policy review gate; final legal text for commercial launch should receive appropriate legal review.
- W1.5 prepares Purchase/Refund UI/content structure only; it does not enable real-money checkout.

Graphics dependency: **G15 Player Information Center UI Pack** provides the shared visual identity/icons/status presentation. Cards, tabs/accordion, typography, scrolling and responsive layout remain reusable runtime UI rather than image-baked layouts.

### Wave 1.5 / Ver 1.1.14 acceptance follow-up (2026-10-26)

**Wave 1.5 status: COMPLETE** (Player Information Center PR A+B+D and Guide PR C previously implemented; no new gameplay authority). The release review for **Ver 1.1.14**, PR #143, was completed in read-only audit Issue #144: baseline `d96cb5c`; Claude reports 71-module deterministic build, full Node regression **804/804 PASS**, and successful PR checks, Frontend deploy, Battle Core parity and workflow-based Production frontend marker check. This is evidence from the audit report, not an independent rerun by Project Lead.

**Mobile/iOS visual acceptance: PASS — Owner verified directly on real device** (reported 2026-10-26). This closes the previously UNKNOWN manual visual QA item for Ver 1.1.14. No separate device test log or screenshot attached here.

**Later main baseline:** Ver 1.1.15 / Client Systems PR-D merged after that review; the above 804/804 count applies to Ver 1.1.14 and must not be misreported as the Ver 1.1.15 test result.

### WAVE 2 — Admin V2 Expansion
**Status: CONTRACTS (ADMIN-V2.md section 22) APPROVED; W2-A (Ver 1.1.20), W2-C (no version bump), W2-D (Ver 1.1.21) and W2-E (Ver 1.1.22) MERGED; W2-F merged DISABLED (Ver 1.1.23); W2-G restore-from-audit in PR (Ver 1.1.24, same flag); ADDITIONAL TOOLS PENDING DESIGN (2026-10-27)**
**Contract/design record:** `docs/ADMIN-V2.md` sections 21-22; Claude read-only audit Issue #144.

- **W2-A — mutation audit logging (approved):** cover all current Admin data mutations, with actor, action, target, sanitized change detail and reliable persistence. Revalidate the eight unaudited mutation actions reported in Issue #144 against the latest code.
- **W2-B — new role tiers (removed by Owner):** do not implement Owner/Admin/Viewer split; preserve existing Admin authentication and all preventive server checks. Action audit supports traceability but does not replace authorization.
- **W2-C — Admin security hardening (approved):** review safe rendering/escaping, CSP/security headers and obsolete legacy Admin authentication code.
- **W2-D — destructive action safety (approved):** typed confirmation, reason, target preview, server validation, audit.
- **W2-E — read-only Audit Viewer (approved):** filterable history with sanitized records.
- **W2-F — Delete Player Item (design only, VERY HIGH):** proposed Player ID lookup → character picker → exact item instance/stack selection and inspector → amount where applicable → review/equipped impact → typed confirmation + reason → atomic server validation/deletion and audit. No wildcard/bulk delete, Mailbox or escrow mutation in V1 without another contract; separate Owner approval required before implementation.
- **Other Admin Tools:** design together with Owner later; no implementation scope approved yet.

Implementation follows risk routing in `AGENTS.md`; API/DB/player data changes require appropriate branches, QA, deployment and live verification. Do not infer approval for economy mutations, destructive tooling or schema changes from this roadmap.

### WAVE 3 — Blacksmith + Crafting Redesign
**Status: WAVE 3.1 IMPLEMENTATION IN PROGRESS — Blacksmith page redesign; Crafting design pending**
**Scope boundary: VISUAL / UX REDESIGN ONLY. Existing gameplay, economy, server authority, API and persistence behavior must remain unchanged unless separately approved by the Owner.**

Wave 3 is split into two independently designed and sequenced work packages:

#### WAVE 3.1 — Blacksmith UI Redesign

**Code organization preparation:** Blacksmith UI and its Phaser forge presentation are separated into dedicated source modules before visual redesign. This refactor preserves current behavior; see [`BLACKSMITH-V2.md`](BLACKSMITH-V2.md).
**Status: IMPLEMENTED AND MERGED TO main; Ver 1.1.67 reference-match pass and Ver 1.1.68 layout/popup and Ver 1.1.69 compact-layout and Ver 1.1.70 lock/odds and Ver 1.1.71 local-locks and Ver 1.1.72 enchant-highlight and Ver 1.1.73 pending-hammer and Ver 1.1.74 hammer-layout fix published; PRODUCTION VISUAL ACCEPTANCE PENDING (Owner recheck)**
**Reference mockup:** [Blacksmith mobile portrait reference](wave3-blacksmith-mobile-reference.jpg)

The approved visual target is to bring the in-game Blacksmith as close as practical to the attached mobile portrait mockup. Treat the image as a visual/layout reference, not as a pixel-perfect or implementation-ready specification. Preserve ThornieDungeons' existing theme, real shared Global Currency Bar and real Global Navigation / GameDock components.

Agreed layout and interaction direction:
- Mobile-first portrait page, opened as a dedicated Blacksmith page from Town Hub (rather than the current Blacksmith panel).
- Top area reuses the game's existing global currency/status presentation; do not create a parallel currency bar.
- Bottom area reuses the existing Global Navigation / GameDock; do not create a parallel navigation system.
- Main content: forge / equipment animation presentation on the left side of the main work area, with currently equipped gear icons on the right. The equipped gear list shows only items equipped at that moment, arranged as a two-column icon grid (two slots per row).
- No equipment is selected automatically on first entry. The player selects an equipped item from the icon grid.
- Selecting an item updates the expandable/collapsible Equipment Detail panel. The detail panel contains the item's existing Enchant options and the option-lock controls.
- Keep the Enchant and Refine action buttons separate at the bottom of the Blacksmith work area.
- The Enchant action button is state-labelled and routed according to the existing item state: use **Enchant** while the item has fewer Enchant options than its rarity allows; when the allowed option count is full, change the action to **Reroll**. Preserve the existing Reroll rules and Lock behavior.
- Refine and Enchant/Reroll trigger their corresponding presentation/animation in the forge area. Animation is presentation only and must not become a source of gameplay outcome or server authority.
- Salvage remains in Inventory as it is today; do not move Salvage into the new Blacksmith page as part of this redesign.

Visual acceptance target:
- Match the reference's overall dark fantasy / ornate gold-and-purple visual language, portrait composition, currency header, forge-versus-equipped-items split, expandable detail area, distinct action buttons, and bottom navigation as closely as practical.
- Use actual shared game components/assets and responsive runtime UI where available. The reference artwork itself is illustrative and does not authorize replacing production assets or baking functional text/controls into a background image.
- On mobile, verify safe areas, vertical scrolling, touch target sizes, detail expand/collapse, and no overlap with the global navigation. Then verify desktop/web responsive behavior.

Strict non-change requirements:
- This is a presentation and navigation redesign only. Do not alter Refine success rates, level rules, costs, materials, Protection Stone behavior, Enchant pools, rarity option limits, Lock rules, Reroll rules, Salvage behavior, inventory ownership, API/Worker contracts, database/schema, or authoritative server-side calculations.
- Do not add, remove, or rebalance gameplay mechanics. Reuse existing authoritative operations and state.
- Owner authorized Wave 3.1 implementation on 2026-11-16. Implementation and behavior-preservation details are maintained in `BLACKSMITH-V2.md`; merge remains gated on Build, regression and UI QA.

#### WAVE 3.2 — Crafting UI Redesign
**Status: DESIGN PENDING / NOT YET AUTHORIZED**

Redesign the presentation and navigation of the existing Crafting experience only. Preserve all current recipes, requirements, material quantities, Gold costs, eligibility rules, output generation, server authority, API and persistence behavior. Define its own UX direction and Design Contract after Wave 3.1 design is finalized; do not infer Crafting layout or behavior from the Blacksmith mockup.

Wave 3.1 and Wave 3.2 are separate design/implementation work packages. Do not combine them into one broad implementation without a separate Owner-approved plan.

### LEGAL & POLICY GATE — PRE-LIVE-MONETIZATION
**Status: REQUIRED BEFORE REAL-MONEY PURCHASES**

Before any real-money Diamond checkout or other live monetization is enabled:
- audit the current Terms, Privacy, Fair Play and Purchase/Refund policies against the actual Production account/data/payment design;
- confirm required player disclosures, consent/age handling, support/refund process and applicable market requirements;
- identify third-party processors/providers and required privacy disclosures;
- obtain appropriate final legal review for the intended launch markets.

This gate does not block WAVE 4 economy/catalog design while real-money checkout remains disabled.

### WAVE 4 — Main Shop + Diamond Economy Design
**Status: APPROVED ROADMAP SLOT / SCOPE DESIGN PENDING**

Shop follow-ups parked from Shop-and-Sell V1 to decide here: multi-row/multi-select selling (reserved sell tab), equipment reroll cost/cooldown, server-sent sell prices instead of a duplicated client formula.

Design the main Shop and future real-money Diamond Pack catalog. This Wave may define pack structure, proposed pricing/value, Diamond purchasing power and economy-safety targets.

**Real-money purchase/checkout is explicitly disabled and out of implementation scope for this roadmap stage.** No client test-purchase/free-Diamond path may grant currency. External payment, receipt verification, refunds and live monetization require a future separately approved contract.

### WAVE 5 — Pet Gacha Redesign
**Status: APPROVED ROADMAP SLOT / SCOPE DESIGN PENDING**

Redesign the existing Pet Gacha after the Diamond economy contract is defined. Current pull cost/rates/duplicate behavior are not automatically locked by this heading; detailed Gacha mechanics and presentation require Project Lead approval. Reuse the shared G13 Pet Avatar family when available.

### ECONOMY AUDIT GATE — PRE-MARKET
**Status: REQUIRED / SCOPE DESIGN PENDING**

Before opening a player marketplace, audit the combined economy created by:
- item/drop acquisition rates;
- Blacksmith/Crafting resource sinks;
- Shop prices and Diamond purchasing power;
- Pet Gacha consumption;
- currency/material generation and existing progression loops.

Resolve economy-breaking findings before Market release rather than relying on Market fees to repair an unstable economy.

### WAVE 6 — Trading Market / Central Listing Marketplace
**Status: APPROVED ROADMAP SLOT / SCOPE DESIGN PENDING**

Build a centralized player listing market, not direct player-to-player trade. Intended direction:
- seller lists eligible items into the Market;
- central browse/search/filter/sort experience;
- another player purchases the listing;
- server-authoritative settlement transfers item/proceeds;
- Market collects an approved fee;
- listing ownership/escrow, concurrency, exact-once purchase, cancellation/expiry and trade eligibility require dedicated contracts before implementation.

Do not implement Market economy rules from this heading alone.

### FUTURE SYSTEM — Dungeon Auto Progress V2
**Status: DESIGN LOCKED / ROADMAP PLACEMENT PENDING**
**Risk: HIGH — Dungeon combat/reward progression and settlement integration; implementation contract + QA required**

Approved design boundary:
- Dungeon Hub will allow the player to choose an eligible previously cleared Starting Floor for Auto Progress; exact Floor-select UI/eligibility must be verified against the current Production Dungeon state during implementation.
- Auto Progress starts at the selected Floor and continues sequentially upward one Floor at a time until the player is defeated or a requested stop completes.
- There is no fixed 20-Floor run cap. Existing equipment Tier bands are the natural farming incentive; lower Floors continue to generate their own lower-Tier rewards.
- Auto Progress uses the real Battle scene and the shared authoritative Battle Core rather than a separate simulated/Skip combat resolver.
- While Auto Progress is active, Battle speed is forced to **x2**.
- **Skip is unavailable** during Auto Progress.
- The legacy/current Battle **Auto** control is hidden/disabled during Auto Progress so only one auto-action owner exists.
- Auto attack mode is intentionally simple: player selects **Basic Attack** or **Use Skills**.
- In Use Skills mode, each Hero decision checks equipped Skill Slots in fixed priority **1 → 2 → 3 → 4**, restarting from Slot 1 on every decision. If a skill cannot currently be used under normal Battle rules, continue to the next slot; if none can be used, fall back to Basic Attack.
- Auto Potion supports player-configured **HP%** and **SP%** thresholds. Potion availability, consumption, cooldown/turn behavior and all other restrictions remain the same as Manual Battle; Auto must not gain extra potion authority.
- A player pressing **Stop Progress** does **not** interrupt the current Battle. Mark the run to stop after that Battle resolves normally.
- If the current Battle wins after Stop Progress was requested, commit that Battle's normal authoritative reward/settlement, do not start the next Floor, then show the run summary.
- If the current Battle is lost, Auto Progress stops because of defeat and shows the run summary.
- Every completed Battle keeps the existing authoritative settlement/idempotency/First-Clear/reward rules. The final Auto Progress Summary is presentation/aggregation only and must not become a client-owned deferred reward commit.
- Summary must distinguish at minimum a normal player-requested stop from defeat and aggregate the completed run's Floors/results/rewards.
- Do not add per-skill HP/MP conditions, target-rule editors, custom rotations, offline combat simulation, or other rule-engine complexity to this approved Auto Progress scope.

**Explicitly not locked here:** Offline/AFK Loot design and rates. That system is still under separate Project Lead design discussion and must not be inferred from this Auto Progress contract.

### WAVE 7+ — FUTURE DESIGN GATE
**Status: NOT YET LOCKED**

Future systems such as Dungeon/content/progression expansion, longer-term endgame loops, live real-money Diamond purchasing, or other new gameplay systems require separate Project Lead design approval before receiving final Wave numbers.

## H01 — Halloween Event V1 (Special Event Lane; between G16 and G17)
**Status: DESIGN IN PROGRESS / OWNER-APPROVED DIRECTION / IMPLEMENTATION NOT AUTHORIZED (2026-10-29)**  
**Risk: HIGH — battle/reward/inventory/event timing authority.**

Owner direction: rotating Raid Boss/Halloween World Event banner every 5 seconds; same dungeon door design recolored dark purple in the upper-left map arch marked by Owner; one fixed Halloween boss using existing battle mechanics; mutually exclusive 5% event weapon / 95% gold reward; one calendar month counted from actual event activation. See [H01-HALLOWEEN-EVENT-V1.md](H01-HALLOWEEN-EVENT-V1.md) for ordered PL → Owner contract → DEV asset interface → Graphics concept/approval → final assets → DEV integration → QA → Owner release dependencies.

Owner has now specified boss **`Haloween nightmare`**, a scythe-wielding reaper riding a skeletal horse: alternate normal/skill turns; random Stun/Silence/Poison skills; existing boss Rage below 50% HP; stats and non-weapon gold match the player's applicable chapter boss (floor 9 → boss 10, floor 11 → boss 20). DEV must verify status support, chapter-boundary mapping and authoritative reward calculation. Owner has specified reward weapon **Excaliburnt**: Mythic sword with a stone/pedestal chunk attached to the blade tip (hammer-like profile), tier by floor at drop and **no unique status**. Exact base stats/tier implementation, wearable asset, entry limits, exact start/expiry treatment and delivery rules remain **Owner pending / DEV audit**. Owner additionally approved a two-stage entry rule: during active-event testing, the gate stays accessible and repeatable with **no random spawn**; only after QA acceptance will Owner choose **30% or 50% appearance chance after a successful dungeon-floor clear** (neither probability is implemented/approved today). Owner approved expiry handling: **no new event battles after cutoff, but runs legitimately started before expiry may finish and receive normal rewards after cutoff**; exact activation time and calendar-month boundary remain pending. Do not start authoritative implementation or R2 release before their gates. Keep H01 isolated from blocked Admin V2 PR #182.

**H01-02B Owner decision closure (2026-10-29):** Stun 0.90×ATK/25%/1 turn, Silence 1.50×ATK/25%/2 turns (Silent Edge Rank 1 values), Poison 0.90×ATK/40%/3 turns with 0.12×ATK poison tick; Excaliburnt Salvage permitted with **zero materials returned**. These close the remaining Owner skill/salvage parameters; H01 implementation still NOT AUTHORIZED until DEV technical design/secure reward authority and QA gates. No artwork started. See H01 contract H01-02B section.

**H01 Owner decision lock (2026-10-29):** 12 gameplay/economy choices approved: equal Stun/Silence/Poison random selection with no consecutive repeated skill (first skill 1/3 each; subsequent selection 1/2 across other two), existing damage/proc/duration, standard Mythic Tier Sword ATK/Enchant/Refine/Salvage/Trade, repeatable permanent Excaliburnt drops, existing Overflow, reference Chapter Boss XP without stones/first-clear/unlock, server-config activation for one Bangkok calendar month, Halloween banner/gate hidden when inactive, and existing server reward RNG only if proven secure/idempotent. Technical gap audit and QA still pending. 30% vs 50% post-QA gate spawn remains deferred. See H01 document §8. No implementation authorized yet.\n\n## 4. GRAPHICS PARALLEL LANE

Graphics work is tracked separately from gameplay Wave numbering.

- G10-G12: COMPLETE / Production.
- G13 Pet Avatar Pack + Shared Pet Selector Presentation: COMPLETE / PRODUCTION VERIFIED (Ver 1.1.17); see `G13-PET-AVATAR-INTEGRATION.md`.
- G14 Global Loading Presentation Pack: COMPLETE / PRODUCTION VERIFIED — Ver 1.1.19 / merged PR #153. Approved 1536×1024 fullscreen Closed/Opening/Open WebP frames, additive manifest keys, one-shot runtime transition, Reduced Motion and asset-failure CSS fallback are live. R2 read-back SHA verification and frontend deployment passed in runs #40333086818 and #40333086817. See `G14-GLOBAL-LOADING-PRESENTATION.md` and `graphics/g14-fullscreen-gate/README.md`.
- G15 Player Information Center UI Pack: COMPLETE / PRODUCTION VERIFIED — Ver 1.1.19 / Issue #152 / merged PR #153. Six approved 128×128 RGBA icons are live with additive `infoCenterUi` mapping, shared optional resolver and emoji fallback; live decode and SHA match passed 6/6. NEW/public-roadmap statuses remain runtime text. See `G15-PLAYER-INFORMATION-CENTER-UI.md`.
- **Skeleton equipment Idle revision07: COMPLETE / OWNER PRODUCTION VISUAL ACCEPTED (2026-10-29).** Idle_02–03 corrected approved layer artwork and bob offsets (−12px / −4px); Idle_01 unchanged. PR #180 review and PR #181 publication merged; R2 read-back SHA 10/10 recorded. Subsequent texture-cache and mixed-equipment pants display corrections reached frontend v1.1.34; Owner confirmed the issue resolved. This closes the scoped Idle visual follow-up; independent browser decode/Phaser checks are not newly claimed. Attack/Death revisions remain outside approved scope. See `docs/SKELETON-EQUIPMENT-VISUAL-AUDIT.md`.
- G16-G20: generic equipment production art, one Tier set at a time after G15 — G16 T1 Beginner/Leather, G17 T2 Bronze, G18 T3 Steel/Chain, G19 T4 Platinum, G20 T5 Dragon Slayer. Each Tier includes its matching Accessory item icon; Accessory remains icon-only with no Hero wearable layer.
- Graphics may run in parallel only where asset/runtime ownership does not conflict with the blocking release gate.

## 5. EXECUTION ORDER

```text
Historical Roadmap W0-W9R + Gameplay WAVE 1-7   ✅ COMPLETE
                     ↓
Dungeon Cloud Sync Gate                          ✅ COMPLETE
                     ↓
Current UI Fix Batch                             ✅ COMPLETE
                     ↓
Accessory V2 Completion                          ✅ COMPLETE
                     ↓
Dungeon V2 Skill + Event acceptance             ✅ COMPLETE
                     ↓
Gate C — Ver 1.1.0 Release Acceptance            ✅ COMPLETE (2026-10-20)
                     ↓
Visible game version                             Ver 1.1.74
                     ↓
NEW WAVE 1 — Global Loading System V1         ✅ COMPLETE (Ver 1.1.1)
                     ↓
WAVE 1 PREP — Client Systems V1                 ✅ PR-C / PR-B / PR-A / PR-D COMPLETE (Ver 1.1.15, 2026-10-26)
                     ↓
WAVE 1.5 — Player Information Center     ✅ COMPLETE (PR A+B+D Ver 1.1.5–1.1.7; PR C Game Guide Ver 1.1.8)
                     ↓
WAVE 2 — Admin V2 Expansion
                     ↓
WAVE 3 — Blacksmith + Crafting Redesign
                     ↓
LEGAL & POLICY GATE — required before live monetization
                     ↓
WAVE 4 — Main Shop + Diamond Economy Design
                     ↓
WAVE 5 — Pet Gacha Redesign
                     ↓
Economy Audit Gate
                     ↓
WAVE 6 — Trading Market / Central Listing
                     ↓
WAVE 7+ — Future design approval required
```

Parallel Graphics lane:
```text
G13 Pet Avatar → G14 Global Loading Presentation → G15 Player Information Center → G16 T1 → G17 T2 → G18 T3 → G19 T4 → G20 T5
```

## 6. Scope-control rule

New findings discovered during the pre-V1.1.0 gate are recorded for the successor roadmap unless they are:
- blockers to the gate;
- player-data/integrity risks;
- security/auth issues;
- defects that make the changed system unsafe or unverifiable.

Do not silently pull unrelated future gameplay into the Ver 1.1.0 gate.


### P0 — Dungeon Battle Authority & Victory Settlement Security
**Status: MERGED; post-merge Production rollout detected and verified by read-only Cloudflare/D1 inspection (2026-11-02)**  
**Risk: VERY HIGH — authoritative Worker state, D1 transactions, inventory and player rewards**  
**PR:** [#196](https://github.com/kimloor/ThornieDungeons/pull/196)  
**Merge commit:** `6f3b8333a7c8105d17d271eccb2ff8105fc5cfb9`  
**Implementation contract:** `BATTLE-RESULT-COMMIT-V1.md` §14

Completed and merged:
- Worker-owned Dungeon Battle state and revision/CAS action sequencing; client checkpoints/results/reward fields cannot authorize Victory or rewards.
- Server-derived terminal outcome with atomic, idempotent settlement and recovery for terminal-but-unsettled battles.
- Durable per-action receipts; Potion inventory decrement, authority transition and receipt commit in one D1 batch.
- Potion preflight remains read-only; stale revisions do not consume inventory; one-time per-character Potion request IDs prevent replay.
- Historical consumed Potion requests remain replay-protected.
- **Universal settled-battle resource carry — COMPLETE / MERGED (PR #204, Ver 1.1.46; merge `841a4ca`).** Worker validates the latest settled completion for the authenticated Character and matching Battle Authority receipt. Victory/Fled carry server-authoritative Hero HP/SP and same-active-Pet HP to any unlocked Dungeon floor or Halloween; Defeat starts the next battle at full resources. Same/previous/next/distant unlocked floor selection and Dungeon/Event/Halloween routing are covered by focused regression. Stale, foreign-character, in-progress, unsettled and malformed tokens are rejected; the client submits only `previousBattleId`, never HP/SP/Pet HP. See `BATTLE-SYSTEM-V1.md` §27 and `H01-HALLOWEEN-EVENT-V1.md` resource-carry integration note.

Verification:
- Battle Core parity exact-head security run [#41433194956](https://github.com/kimloor/ThornieDungeons/actions/runs/41433194956) PASS; branch-associated run [#41433203981](https://github.com/kimloor/ThornieDungeons/actions/runs/41433203981) PASS.
- Admin V2 QA [#41433203976](https://github.com/kimloor/ThornieDungeons/actions/runs/41433203976) PASS.
- Actual D1 QA [#41434632747](https://github.com/kimloor/ThornieDungeons/actions/runs/41434632747) PASS, R01–R04, exact source SHA `a02f40b6edb8570bb084a737733e3e84447a43b1`, isolated Staging D1 only.
- QA Worker and run-specific Staging fixtures removed; zero matching rows remain and `PRAGMA foreign_key_check` reports zero violations.

Post-merge Production verification (read-only audit, 2026-11-02):
- Cloudflare records show `thornie-dungeons-api` Version **107** serving **100%** traffic from `2026-11-02 14:16:21 UTC`; its active D1 binding is Production database `thornie-dungeons-db`.
- Cloudflare records show `thorniedungeons` frontend Version **1962** serving **100%** traffic from `2026-11-02 14:17:10 UTC`.
- Production D1 migration ledger confirms `0031_battle_authority_v1.sql` applied at `14:16:14 UTC`, followed by `0032_battle_action_idempotency_v1.sql` at `14:16:15 UTC`.
- Production schema contains both new tables and all four expected indexes. Read-only `PRAGMA foreign_key_check` returned zero violations. No battle-authority/action-receipt rows existed at audit time; 17 historical consumed Potion receipts remain in `character_operation_receipts` and the deployed runtime checks that table directly to reject reuse.
- Direct public HTTP smoke testing could not be completed from this session because public hostname resolution failed. Treat runtime smoke/real-player flow verification as **pending**, not passed.
- The post-merge Production rollout is recorded here because it is observable in Cloudflare; no Production migration/deploy command was issued manually by Project Lead during this audit. Do not run a duplicate migration or redeploy as part of this record.

## Backlog (unscheduled)

- Guest Login V1: design recorded in `docs/GUEST-LOGIN-V1.md` (draft, risk HIGH, awaiting Owner approval and a roadmap slot).

---

## 7. CURRENT PROJECT STATUS — 2026-11-02

**Current release baseline:** PR #196 is merged and its post-merge Production rollout is observable. Routine real-player gameplay acceptance is still in progress; do not describe the P0 release as fully gameplay-verified until the outstanding live flow checks pass.

### 7.1 P0 Dungeon Battle Authority — IMPLEMENTED / MERGED / PRODUCTION ROLLOUT OBSERVED

- PR [#196](https://github.com/kimloor/ThornieDungeons/pull/196), merge commit `6f3b8333a7c8105d17d271eccb2ff8105fc5cfb9`.
- Latest documented main before this status update: `2a5bac2a9e434e12c708332b857f66f42bd27dba`.
- Production API Worker `thornie-dungeons-api` Version **107** and frontend Worker `thorniedungeons` Version **1962** were observed at 100% traffic.
- Production D1 migrations 0031 and 0032 were observed applied; read-only `PRAGMA foreign_key_check` returned zero violations.
- Battle Core parity, Admin V2 QA, and isolated Actual D1 R01–R04 security QA passed. Evidence and limitations are recorded in §14.6 of `BATTLE-RESULT-COMMIT-V1.md`.
- Public HTTP smoke verification from the audit session remained pending due hostname resolution failure. Production rollout observation is not equivalent to complete live gameplay acceptance.

### 7.2 Production QA account and environment policy — DOCUMENTED

- Owner-approved routine QA policy is now recorded in `docs/PRODUCTION-QA-POLICY-V1.md`.
- Designated Production QA identity: Player ID `chatgpt`, Character `gpt1`, Character ID `char-1793631141111-8kzn3j2j`.
- Routine gameplay/UI/regression QA uses this account through the normal game client. Staging D1/staging Worker are no longer the default for routine gameplay QA.
- Security fault injection, forged requests, destructive probes, direct database writes, migrations, and fixture cleanup remain separate and require specific authorization.
- Initial account state was confirmed read-only: Level 1, XP 0, Gold 0, Floor 1, Potions 2, Diamonds 0.
- **Seed is NOT APPLIED.** A bounded Level 10 / 20 HP Potion / 20 MP Potion / basic equipment / modest Gold plan is documented as proposed only. Do not modify Production data through ad-hoc SQL. First identify a supported, audited Admin/QA grant path; if none exists, stop for Owner decision.
- `AGENTS.md` now points all contributors to the Production QA policy.

### 7.3 Immediate active work — P0 LIVE GAMEPLAY REGRESSION

**Status: OPEN / RELEASE ACCEPTANCE BLOCKER**

Owner-reported Production symptom after the P0 rollout: after using a Potion, the next Attack action displays `Battle action was rejected by the server.`

- This is a suspected Potion → Attack revision/sequence regression; root cause is not yet confirmed.
- Reproduce only with the designated QA account through normal game-client actions.
- Capture request/response and server-side diagnostics using safe, non-secret logging; do not use forged payloads, fault injection, or direct database edits.
- Verify Potion consumption exactly once, then confirm the subsequent legal Attack is accepted and battle state/rewards remain correct.
- Do not declare the regression fixed until the exact live flow passes and relevant automated regression is green.

### 7.4 Next execution order

1. Discover a supported, audited Admin/QA grant mechanism; seed the designated account only through that mechanism, then read back and verify progression, inventory, ownership/provenance, and audit evidence.
2. Diagnose and fix the Production Potion → Attack regression using a high-risk branch and applicable QA/release gates.
3. Complete bounded live Production gameplay acceptance with the designated QA account; record build/version and before/after state.
4. Reconcile H01 Halloween implementation/QA status against the current PRs and contract before assigning further work; do not rely on stale H01 status text elsewhere in this roadmap.
5. Resume approved roadmap work only after the active P0 gameplay blocker is closed.

- **H01-00 / H01-01 / H01-02 / H01-02B:** Design, Owner decisions and interface/technical contract review documented; maintain high-risk server-authority gates.
- **H01-03:** Owner concept approval 3/3 (purple Boss Gate variant, Haloween nightmare, Excaliburnt Rev2).
- **H01-04:** **GRAPHICS ARTWORK ACCEPTED / OWNER VISUAL PASS**. PR #183 (Draft, `art/h01-04-final-graphics`) contains recovered 17/17 final exports, verified SHA/dimensions/alpha and review materials. Owner reviewed repo images and accepted visual appearance. Excaliburnt Death_01/02 retain intentional transparent weapon layers under established convention. No regeneration required.
- **H01-05 (DEV COMPLETE / QA PENDING):** isolated branch implements server-status-driven visibility, 5-second Raid/Halloween banner rotation with interval cleanup and scoped map-gate placement. No version bump, activation or release.
- **H01-06 (DEV COMPLETE / STAGING QA PENDING / HIGH RISK):** server-issued event window/context, fixed boss and deterministic skill cycle, protected expiry resume, reference-boss stats/XP/gold and exclusive 5% Excaliburnt / 95% gold settlement are implemented with existing exact-once completion and Overflow paths. Real staging D1 concurrency/rollback remains H01-08 evidence; Admin #182 is untouched.
- **H01-07 (LOCAL INTEGRATION + PHASER QA COMPLETE / PUBLICATION PENDING):** approved 17/17 bytes are staged under `r2-upload`, manifest/item resolver and scoped Excaliburnt hand occlusion are bound, automated 7×8 contract/SHA checks pass, and the real Phaser Canvas fixture passes 56/56 with zero load/order/grip failures. Production R2 upload/read-back is deliberately not performed without release authority.
- **H01-08/09/10:** Independent staging QA, explicit Owner release authorization and closure; **NOT STARTED**.

**Boundary:** H01-05–07 source implementation is now prepared only on a separate DEV branch for Draft PR review. This does not approve Production D1 modification, R2 publication, merge, deploy, event activation or final H01 release. H01-08 independent staging QA and H01-09 explicit Owner authorization remain mandatory.


## 8. Latest status reconciliation — H01 (2026-11-03)

**H01 Halloween Event V1: CLOSED — Owner-confirmed Production QA PASS.** This status supersedes older H01-08/09/10 “not started,” “QA pending,” “release blocked,” and “do not activate” notes above where they conflict with the final closeout records in `docs/H01-RELEASE-GATE-2026-11-03.md` and `docs/H01-HALLOWEEN-EVENT-V1.md`.

Owner confirmed that Event Preview entry, battle completion, reward grant, persistence, and post-battle state passed in Production. Owner explicitly accepted two untested edge cases as deferred risk: (1) rapid repeated entry taps / duplicate protection, and (2) attempting entry after Event expiry/inactivation. They are NOT TESTED, not PASS; if issues arise, deliver a hotfix. H01 closure does not itself activate the Event; activation remains controlled separately.


### Wave 3.1 implementation record — 2026-11-16
- Dedicated Blacksmith page replaces the modal overlay and reuses the App Global Currency Bar plus shared GameDock.
- Forge/equipped layout, equipped-only two-column grid, no default selection, expandable Equipment Detail, Lock controls, separate Refine action and conditional Enchant/Reroll action are implemented on the feature branch.
- CSS-only placeholders are used where final forge artwork/VFX assets are not yet available.
- Existing server-authoritative handlers are reused; no API/Worker/D1 changes are in scope.
- Target app version: Ver 1.1.61. Update Build/QA/merge status only from workflow evidence.


### Blacksmith Production mobile layout follow-up — 2026-11-16
- Owner supplied a Production screenshot requesting removal of the top Inventory shortcut, a distinct heading panel, and compact workbench/equipment with bounded Equipment Detail expansion.
- Presentation-only follow-up; bottom GameDock Inventory and existing Blacksmith handlers remain unchanged.
- Target version: Ver 1.1.61 (Owner-directed: retain the existing version; do not bump). Record build, deployment and Production visual QA only from workflow and owner evidence.
