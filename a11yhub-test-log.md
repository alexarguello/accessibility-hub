# A11YHub — Accessibility Test Log

Manual tests run after each change. Flagged for future automation where possible.
Automated tests live in `accessibility-resource/e2e/`.

---

## HOT-001 — Hot Topics filter buttons
**Change:** aria-live count, aria-atomic, removed redundant sr-only span, simplified aria-label on topic links, removed auto-focus useEffect  
**Files:** `accessibility-resource/src/pages/hot-topics.js`  
**Date:** June 2026  
**Status:** ✅ Done — all core behavior tests pass. ⚠️ V1 and SR1 expectations updated 2026-06-19 to reflect HOT-003 redesign (button labels, pressed state styling changed).

### Keyboard tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| K1 | Tab to the first filter button | Focus lands on the button, visible focus ring appears | ✅ Pass |
| K2 | Press Space or Enter on a filter button | Button activates, topic list updates | ✅ Pass |
| K3 | Tab through all four filter buttons | Each button is reachable in order, no traps | ✅ Pass |
| K4 | Activate two filters, then deactivate one | Button unpresses, list updates accordingly | ✅ Pass |

### Screen reader tests (NVDA + Firefox recommended)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| SR1 | Focus a filter button, listen to announcement | Reads label ("Filter by Tool (rectangle · solid border)"), role ("toggle button"), and state ("pressed" or "not pressed") — category name announced once only | ⬜ Retest — aria-label format changed in HOT-003 |
| SR2 | Activate a filter button | Live region announces e.g. "Showing 3 of 18 topics. Filtered by: Protocol" | ✅ Pass |
| SR3 | Activate a second filter | Live region announces full updated message (both filters + new count) | ✅ Pass |
| SR4 | Deactivate all filters | Live region announces "Showing all 18 topics" | ✅ Pass |
| SR5 | Tab to the topics list after filtering | Focus moves into the list; no unexpected announcements | ✅ Pass |
| SR-NEW-1 | Activate filter, listen after | Focus stays on button; NVDA announces count via live region | ✅ Pass — NVDA reads count + filtered categories via live region |
| SR-NEW-2 | Press arrow keys after filtering | Right arrow triggers NVDA browse mode (virtual cursor) — reads forward through DOM: remaining filter button labels → live region → topic grid (filtered items only). TAB moves focus element-to-element correctly. Arrow key behavior is expected; no code bug. | ✅ Pass (expected browse mode behavior — original expectation was wrong) |
| SR-NEW-3 | Activate filter, then Tab | Focus moves to first topic link in filtered list | ✅ Pass |

### Visual / functional tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| V1 | Activate a filter button | Button shows pressed state: checkmark prefix + bold text + drop-shadow ring (useFilter uses stronger drop-shadow instead of box-shadow, which doesn't follow clip-path) | ⬜ Retest — active state styling changed in HOT-003 |
| V2 | Check srOnly is visually hidden but AT-accessible | sr-only text not visible; live region still announced by screen reader | ✅ Pass — filter status is intentionally visible (removed srOnly, added filterStatus class) |
| V3 | Console: `document.querySelector('[aria-label="Filter by category: Protocol"]').getAttribute('aria-pressed')` | Returns "true" when active, "false" when not | ✅ Pass |
| V4 | Filter by "Tool", then "Concept" | Only Tool + Concept topics appear in the list | ✅ Pass |

### Open issues
_None._

### CSS fixes applied (HotTopics.module.css)
- **HOT-001-CSS-A** (WCAG 2.4.7) `.topic-tag:focus` / `.topic-tag:hover` → `.topicTag:focus` / `.topicTag:hover` — dead selectors; topic links had no focus ring.
- **HOT-001-CSS-B** `.filterStatus` class added — was used in JS line 100 but missing from CSS; live region rendered without layout stability (`min-height: 1.4em` prevents shift on filter change).
- **HOT-001-CSS-C** `.inactive { opacity: 0.5 }` → `color: #767676; border-color: #ccc` — opacity halved contrast on colored text; replaced with explicit neutral grey.
- **HOT-001-CSS-D** Duplicate rules removed: `.filterButton`, `.legendSection`, `.legendGrid`, `.legendItem` each appeared twice; merged into single declarations.
- **HOT-001-CSS-E** `.srOnly` already camelCase — no rename needed (original open issue was already resolved).

### Resolved issues
- **HOT-001-NVDA** ✅ Root cause: NVDA + Brave browser incompatibility. Brave's sandboxing breaks accessibility APIs — NVDA only reads "Chrome legacy window". **Always test NVDA with Firefox.** Not a code bug.

### ⚠️ Standing rule: NVDA testing must use Firefox
NVDA has known issues with Brave and other Chromium-based browsers. Firefox is the reference browser for all screen reader tests in this project.

### Automation notes
- K1–K4: automatable with Playwright keyboard API
- SR1–SR5: use axe-core as proxy for ARIA state validation
- V3: automatable with `@axe-core/playwright`
- V4: automatable with Playwright — assert visible list items match expected types

---

## HOT-002 — Hot Topics page integrity (automated)
**Change:** Added Playwright e2e test suite to guard against the filter page being silently replaced by the mermaid flatmap.  
**Files:** `accessibility-resource/e2e/hot-topics.spec.js`, `accessibility-resource/playwright.config.js`  
**CI job:** `e2e` in `.github/workflows/ci-checks.yml` (runs after `build`, blocks on failure)  
**Date:** June 2026  
**Status:** ✅ Tests written — run `npm run test:e2e` from `accessibility-resource/` after first install (see Setup below)

**Background:** The navbar "Hot Topics" item was accidentally pointed at `/docs/hot-topics` (the auto-generated mermaid flatmap index) instead of `/hot-topics` (the React filter page at `src/pages/hot-topics.js`). The filter UI was silently unreachable with no build error. Fixed 2026-06-18; this suite prevents recurrence.

### Setup (first time only)
```bash
cd accessibility-resource
npm install          # installs @playwright/test
npx playwright install --with-deps chromium firefox
npm run build        # required — tests run against the built site
npm run test:e2e
```

### Tests

| # | Test | What it catches | Automated |
|---|------|-----------------|-----------|
| N1 | Navbar "Hot Topics" link resolves to `/hot-topics` | Navbar repointed to wrong path | ✅ |
| N2 | Page is NOT the mermaid flatmap (no `.mermaid` element) | React page replaced by generated index | ✅ |
| F1 | Filter group `[role=group]` is visible | Filter UI removed or hidden | ✅ |
| F2 | 4 filter buttons present with `aria-pressed="false"` on load | Button count changed; ARIA missing | ✅ |
| F3 | Topic cards visible on load | List not rendering | ✅ |
| F4 | Activating a filter sets `aria-pressed="true"` and updates live region | Filter state broken | ✅ |
| F5 | Deactivating all filters restores "all topics" in live region | Filter reset broken | ✅ |
| K1 | Filter button is keyboard-focusable and activatable with Space | Keyboard regression | ✅ |

### Open issues
_None._

### Automation notes
- All tests run in Chromium and Firefox (see `playwright.config.js`)
- Playwright report uploaded as a CI artifact on every run (pass or fail)
- To add more e2e tests: create `accessibility-resource/e2e/<name>.spec.js`

---

## LINK-001 — Broken internal path replacement
**Change:** `/accessibility-resource/docs/` → `/accessibility-hub/docs/` in overview.md and overview_upload.md  
**Files:** `accessibility-resource/docs/00-about/overview.md`, `accessibility-resource/overview_upload.md`  
**Date:** June 2026  
**Status:** ✅ Done — pending CI confirmation on push

### Tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| L1 | Run CI markdown-link-check | Zero broken link failures on overview files | ⬜ Re-run pending — history: (a) 2026-06-09 first run CRASHED on the space in the old filename (`find \| xargs` unquoted); fixed via rename + `find -print0 \| xargs -0`. (b) Second run: checker worked but reported two classes of FALSE positives, both fixed in `.mlc-config.json`: **403s** — sites that block bot requests but work in a browser; 403 added to `aliveStatusCodes`. **Fake 404s ending in `)%22%5D`** — not real links: the checker scans raw frontmatter and grabs `https://github.com/...)"]` from `author: ["Name (url)"]`. First fix (`["']` pattern) failed — the checker URL-encodes links BEFORE pattern matching, so the pattern must match `%22|%5D` too. Corrected to `[\"']\|%22\|%27\|%5B\|%5D`; verified locally with markdown-link-check: artifact link shows `[/]` (ignored), legit links incl. URLs ending in `)` still checked. Also added 405 to aliveStatusCodes (nia.nih.gov rejects HEAD) and raised timeout to 20s (fcc.gov status 0). HOW TO READ: `continue-on-error: true` means green proves nothing — read the step log for ERROR lines. Expect real broken links in contributing.md (backlog #11). |
| L2 | Open the live site Overview page, click each section link | Each link navigates to the correct page (no 404) | ✅ Pass (with caveat) — verified 2026-06-09 by fetching the live page and matching every listed path against the generated sitemap slugs; all resolve. CAVEAT: the section paths in overview.md are plain text like `For Users (/accessibility-hub/docs/for-users)`, NOT clickable links — nothing to click. Improvement filed: convert them to real markdown links. One stale path (`how_to-%20contribute`) found and fixed (see GEN-001/G6). |
| L3 | Check contributing.md links still resolve | GitHub repo links with `/accessibility-resource/docs/` still work | ✅ Pass — verified in terminal |

### Automation notes
- L1: already automated via `.github/workflows/ci-checks.yml` (markdown-link-check step)
- L2: automatable with Playwright — `expect(page).not.toHaveURL(/404/)` after each link click
- L3: covered by CI link-check

---

## FLATMAP-001 — Non-JS text navigation fallback
**Change:** Added `build_text_nav()` to `generate_mermaids.py`; emits `<details class="flatmap-text-nav">` block after each mermaid code fence in all three generator functions.  
**Files:** `accessibility-resource/flatmap-tools/generate_mermaids.py` (run to regenerate all `index.md` files)  
**Date:** June 2026  
**Status:** ✅ Done — verified visually in `npm run serve`

### Keyboard tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| K1 | Tab to the "Text navigation" `<details>` summary on any flatmap page | Focus lands on summary, visible focus ring appears | ✅ Pass |
| K2 | Press Space or Enter on the summary | `<details>` expands, list of links becomes visible | ✅ Pass |
| K3 | Tab through the expanded link list | Each link is reachable in order, no traps | ✅ Pass |
| K4 | Press Enter on a link | Navigates to the correct section page | ✅ Pass |
| K5 | Press Space or Enter on expanded summary | `<details>` collapses | ✅ Pass |

### Screen reader tests (NVDA + Firefox)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| SR1 | Navigate to Site Overview, enter browse mode | NVDA announces "Text navigation (no-JS / screen reader alternative), collapsed" for the `<details>` summary | ✅ Pass |
| SR2 | Activate the summary | NVDA announces "expanded"; link list items become readable | ✅ Pass |
| SR3 | Read through link list | Each item announced as a link with the section name; no orphan or duplicate entries | ✅ Pass |
| SR4 | Activate a link | NVDA announces new page title on navigation | ✅ Pass |
| SR5 | Repeat SR1–SR4 on For Developers index and Full Site Map pages | Same behavior on all generated flatmap pages | ✅ Pass |

### Visual / functional tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| V1 | Load Site Overview in browser with JS enabled | Mermaid graph renders above; `<details>` section visible below | ✅ Pass |
| V2 | Count links in `<details>` list vs nodes with click handlers in the mermaid block | Counts match | ✅ Pass |
| V3 | Disable JS (DevTools → Network conditions → JS blocked), reload | Mermaid doesn't render; `<details>` fallback still present and all links resolve | ✅ Pass |

### Open issues
_None._

### Resolved issues
- **K1-REACHABILITY** ✅ Resolved 2026-06-24 — `<details>` text nav now renders BEFORE the mermaid block. Keyboard users reach it without tabbing through the entire graph. (WCAG 2.4.1 — bypass blocks)

### Automation notes
- K1–K5: automatable with Playwright keyboard API (`page.keyboard.press('Tab')`, `press('Enter')`)
- SR1–SR4: use axe-core to verify `<details>` / `<summary>` role semantics; full SR flow requires manual NVDA test
- V2: automatable — parse generated `index.md`, assert link count in `<details>` equals `click` line count in mermaid block
- V3: automatable with Playwright — `page.setJavaScriptEnabled(false)`, assert `details` element visible and links resolve

---

## FLATMAP-002 — Legend mismatch fix
**Change:** Removed icon_tags row from `create_compact_legend()` in `generate_mermaids.py`. Icons were never visible in the graph because `create_node_label()` calls `_strip_emojis()` on every label before writing to mermaid.  
**Files:** `accessibility-resource/flatmap-tools/generate_mermaids.py`  
**Date:** June 2026  
**Status:** ✅ Done — verified visually in `npm run serve`

### Visual / functional tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| V1 | Load any flatmap page, inspect the Legend | Legend shows only border color dots and background color rows; no emoji icon entries | ✅ Pass |
| V2 | Compare mermaid node appearance to legend entries | Every entry in the legend corresponds to a visible visual property on at least one node | ✅ Pass — resolved by FLATMAP-003 legend redesign (Alex verified 2026-06-09) |
| V3 | Run generate_mermaids.py, grep generated index.md files for icon legend pattern | No `\*\*🚧\*\*` / `\*\*💻\*\*` style entries in any legend block | ✅ Pass |

### Open issues
- **LEG-001** 🔴 Depth-based background colors (5-color palette: blue, purple, pink, orange, green) are visible throughout the graph but not explained in the legend. They are applied via `classDef col{d}` (structural depth), not via tag config, so `create_compact_legend()` never sees them. Fix: add a "node color = depth in site hierarchy" note to the legend output, OR explicitly document the palette.
- **LEG-002** 🔴 `bg grey: status:review-needed, status:draft, status:missing` has no visual indicator — the text "bg grey" is not self-explanatory to a sighted user and provides no color sample. Fix: add inline HTML color swatch (small colored square via inline style) next to each bg/border label.
- **LEG-003** 🟡 Legend `<small>` block and `<details>` text nav are rendered with no visual separation. Fix: add `margin-top` / `border-top` CSS to `.flatmap-text-nav` in Docusaurus custom CSS, or add inline style in the generator.

### Automation notes
- V3: automatable — add a CI step that greps all generated `index.md` files for bold-emoji patterns in `<small>` legend blocks and fails if found

---

## FLATMAP-003 — Legend split: mini legend + dedicated legend page
**Change:** Replaced the large inline SVG legend with a compact 580×78 strip (`create_mini_legend()`) under every flatmap, linking to a new auto-generated full legend page at `/docs/about/legend` (`generate_legend_page()` writes `docs/00-about/legend.md` each run: full SVG + markdown text tables). Old function renamed `create_full_legend()`, now used only by the legend page.  
**Files:** `accessibility-resource/flatmap-tools/flatmap_styles.py`, `accessibility-resource/flatmap-tools/generate_mermaids.py`  
**Date:** June 2026  
**Status:** ✅ Done — all tests pass (V1–V5, K1–K2, SR1–SR3; Alex verified 2026-06-09). SR2 closed as test-technique (LEG-004).

### Visual / functional tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| V1 | Load each flatmap page (Site Overview, section indexes, Full Site Map) | Compact mini legend renders below the graph: one Status row (4 shapes), one Level row (4 border samples) | ✅ Pass |
| V2 | Click the "How to read this map — full legend" link under the mini legend | Navigates to `/docs/about/legend`; full legend page displays with large SVG + explanation | ✅ Pass |
| V3 | Check the About section flatmap and text nav | "Map Legend" appears as a clickable node and as a text-nav link | ✅ Pass |
| V4 | Run `generate_mermaids.py` twice | `legend.md` regenerates identically; no drift between mini legend and full page styles | ✅ Pass |
| V5 | Open `/docs/about/legend`, check "Folder colors" section | Depth swatch strip (5 colors, Depth 0–4+) + table render; intro lists three encoded signals | ✅ Pass |

### Keyboard tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| K1 | Tab to the full-legend link below the mini legend | Focus lands on the link, visible focus ring appears | ✅ Pass |
| K2 | Press Enter on the link | Navigates to the legend page | ✅ Pass |

### Screen reader tests (NVDA + Firefox)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| SR1 | Browse to the mini legend SVG | NVDA announces the aria-label summary (status = shape, level = border pattern, all eight values named) | ✅ Pass |
| SR2 | On the legend page, navigate both markdown tables with browse-mode arrows / Ctrl+Alt+Arrows | Tables navigable cell-by-cell, headers announced; same info as the SVG | ✅ Pass — original "reads row by row" expectation was wrong (NVDA doesn't auto-read tables); see resolved LEG-004 |
| SR3 | Browse the full legend SVG on the legend page | Announced as image with aria-label "Flatmap legend: status shapes and level border patterns" | ✅ Pass |

### Open issues
_None._

### Resolved issues
- **LEG-004** ✅ (SR2) Resolved 2026-06-09 — test-technique, not a code bug (same pattern as SR-NEW-2 in HOT-001). NVDA does not auto-read tables; rows are reachable with browse-mode arrows / `Ctrl+Alt+Arrows` table navigation. SR2 expectation updated: "Tables are navigable cell-by-cell with Ctrl+Alt+Arrows, announcing headers."
- **LEG-001** ✅ Resolved — `create_depth_legend()` added to `flatmap_styles.py`; legend page now has a "Folder colors — depth in the hierarchy" section with an SVG swatch strip (aria-labelled) + text table, both generated from `DEPTH_PALETTE` so they can't drift. Verify visually via V5.
- **LEG-002** ✅ Resolved by redesign — text-only "bg grey" rows are gone; mini and full legends show real rendered samples (shape + fill + border) for every entry.
- **LEG-003** 🟡 Likely resolved — mini legend has its own bordered white background, giving visual separation from the text nav. Confirm visually alongside V3.

### Automation notes
- V4: automatable — run generator twice in CI, `git diff --exit-code` on generated files
- K1–K2: automatable with Playwright keyboard API
- SR1/SR3: use axe-core to assert `role="img"` + non-empty `aria-label` on legend SVGs
- V2: automatable with Playwright — click link, assert URL and `h2` text "Map Legend"

---

## GEN-001 — Title-parsing hardening + malformed slug fixes
**Change:** (1) Removed inline template comment from `title:` in `accessible-web-dev-checklist.md` — it leaked into generated text-nav links as "...Checklist # A concise, descriptive title...". (2) Renamed `how_to- contribute.md` → `how-to-contribute.md` and `accessible-ap-_design-guide.md` → `accessible-api-design-guide.md` (malformed slugs; space / stray chars in URL). (3) Hardened title extraction: `flatmap_nodes.extract_title()` strips inline YAML comments (quoted titles containing `#` preserved) and its H1 fallback skips frontmatter; `util.extract_title()` skips frontmatter when scanning for H1 (frontmatter comments like `# Resource Metadata:` could become breadcrumb titles).  
**Files:** `accessibility-resource/docs/20-for-developers/` (3 files), `accessibility-resource/flatmap-tools/flatmap_nodes.py`, `accessibility-resource/flatmap-tools/util.py`  
**Date:** June 2026  
**Status:** ✅ Done — all tests pass (G4/G5 verified by Alex 2026-06-09). Follow-up fix: two hand-written references to the old slug (`how_to-%20contribute`, URL-encoded space — evaded the original grep) found in `overview.md` + `overview_upload.md`; both updated to `/for-developers/how-to-contribute`.

### Unit tests (parser logic)
| # | Input | Expected | Pass/Fail |
|---|-------|----------|-----------|
| U1 | `title: My Page  # comment` | `My Page` | ✅ Pass |
| U2 | `title: "Quoted # not comment"` | `Quoted # not comment` | ✅ Pass |
| U3 | Frontmatter comment `# Resource Metadata:` + body `# Real H1` | `Real H1` (both parsers) | ✅ Pass |
| U4 | No frontmatter, `# Plain H1` | `Plain H1` | ✅ Pass |
| U5 | `title: C# Accessibility Guide` (no space before #) | unchanged | ✅ Pass |

### Generated output checks
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| G1 | grep generated docs for `A concise` | No matches in generated index/sitemap files | ✅ Pass |
| G2 | grep generated docs for old slugs (`how_to- contribute`, `ap-_design`) | No matches | ✅ Pass |
| G3 | Text-nav links use new slugs with correct titles | `/for-developers/how-to-contribute`, `/for-developers/accessible-api-design-guide` | ✅ Pass |
| G4 | `npm run build` + `serve`, open For Developers flatmap | Clean titles, links resolve, no 404 | ✅ Pass |
| G5 | After deploy: old URL `/for-developers/accessible-ap-_design-guide` | Will 404 — confirm no external links rely on it (URL change accepted) | ✅ Pass |
| G6 | grep repo for URL-encoded old slugs (`%20contribute`, `ap-_design`) | Zero matches incl. hand-written prose refs | ✅ Pass — after fixing overview.md + overview_upload.md (2026-06-09). Lesson: when renaming files, grep the URL-encoded variant too. |

### Automation notes
- U1–U5: keep as a pytest file under `flatmap-tools/` (currently run ad hoc)
- G1–G2: add CI grep step over generated `index.md` files (same place as the emoji-legend grep idea in FLATMAP-002)

---

## HOT-003 — Hot Topics visual redesign
**Change:** Full visual redesign of `hot-topics.js` and `HotTopics.module.css` to align with the mermaid flatmap design language. Shape + border pattern dual-encode card type (WCAG 1.4.1). Emojis removed site-wide (inaccessible by default). Breadcrumb added. Protocol color swapped amber → blue for contrast.

**Files:** `accessibility-resource/src/pages/hot-topics.js`, `accessibility-resource/src/pages/HotTopics.module.css`  
**Date:** 2026-06-19  
**Status:** ⬜ Awaiting verification — run `npm run build && npm run serve` first.

### Shape encoding applied
| Type | Shape | Border | Fill | Text | Border color |
|------|-------|--------|------|------|--------------|
| tool | rectangle (4px radius) | solid 2.5px | #e6f4ea | #205d3b | #b4dfc5 |
| concept | pill (20px radius) | dashed 2.5px | #f1f5f9 | #1e293b | #cbd5e1 |
| protocol | double-border rectangle | dotted 2.5px + inner ::before ring | #e7f0fd | #1e40af | #b6c8f3 |
| use | inward-notch pentagon (clip-path) | drop-shadow border | #fff0e6 | #7c2d12 | #f6c8a5 |

### Visual / functional tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|----------|
| V1 | Load `/hot-topics`, inspect each card type | tool = rectangle + solid green border; concept = pill + dashed slate border; protocol = double dotted blue border; use = right-side V-notch + orange drop-shadow border | ✅ Pass |
| V2 | Inspect filter buttons | Each button background, border color, border style, and shape match its card type (including pill for concept, double-ring for protocol, notch for use) | ✅ Pass |
| V3 | Click no filters (default state) | All 4 filter buttons display at full opacity with their type colors visible | ✅ Pass |
| V4 | Click one filter button | That button gets checkmark + bold + ring; all other buttons dim to ~55% opacity but their shape and color remain readable | ✅ Pass |
| V5 | Check use case cards in the grid | The V-notch on the right side is contained within the card boundary — no arrow tip overlapping the next card | ✅ Pass |
| V6 | Compare protocol (blue) and use (orange) cards side by side | Colors are clearly distinct — not similar shades | ✅ Pass |
| V7 | Inspect page top | "← Home" breadcrumb link visible above the `<h1>` | ✅ Pass |
| V8 | Console: `document.querySelectorAll('.hot-topics_topic-use__*').forEach(el => console.log(window.getComputedStyle(el).clipPath))` (adjust class name for CSS Modules hash) | Returns a polygon value, confirming clip-path is applied | ⬜ |

### Keyboard tests
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| K1 | Tab to the breadcrumb "← Home" link | Focus lands on link, visible focus ring appears | ⬜ |
| K2 | Press Enter on the breadcrumb | Navigates to home page (`/accessibility-hub/`) | ⬜ |
| K3 | Tab through filter buttons | All 4 reachable; use case button (clip-path shape) still focusable and shows focus ring | ⬜ |
| K4 | Tab to a use case topic card | Focus ring visible (box-shadow ring — rectangular, which is acceptable for clip-path shapes) | ⬜ |

### Screen reader tests (NVDA + Firefox)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| SR1 | Focus each filter button, listen | Reads e.g. "Filter by Tool (rectangle · solid border), toggle button, not pressed" — shape description included in label; no emoji announced | ⬜ |
| SR2 | Focus a topic card link, listen | Reads e.g. "Tool: Alt Text AI, link" — no emoji, no shape description (shape is visual-only; type is in the label) | ⬜ |
| SR3 | Browse to breadcrumb in reading mode | NVDA announces "← Home, link" (or similar) within a navigation landmark | ⬜ |
| SR4 | Activate a filter; listen to live region | "Showing N of 18 topics. Filtered by: [Type]" — unchanged from HOT-001 SR2 | ⬜ |

### Open issues
_None identified yet — pending verification._

### Implementation notes
- `clip-path` on `.topic-use` and `.useFilter` means `border` and `box-shadow` don't follow the shape. `filter: drop-shadow()` is used instead for the visible outline. Focus ring for `.topic-use` is also drop-shadow-based.
- Protocol `::before` pseudo-element provides the inner dotted ring (avoids outline/focus conflict).
- Inactive filter state uses `opacity: 0.55` — only applied when `hasActiveFilter && !isActive`. Default state (no filter selected) shows all buttons at full opacity.
- Emojis fully removed from all user-facing strings; `categoryEmojis` constant deleted.

### Automation notes (HOT-002 suite — check for breakage)
- HOT-002 F2 (`aria-pressed="false"` on 4 buttons at load): still valid, re-run to confirm
- HOT-002 K1 (Space activates filter): still valid
- No HOT-002 tests check the exact `aria-label` text, so the label format change in HOT-003 does not break the automated suite
  - **Correction 2026-11-15:** this was wrong. Four tests located the buttons by the old label text ("Filter by category: Tool") and failed in CI from HOT-003 onward. Locators in `e2e/hot-topics.spec.js` now match the start of the current label (`/^Filter by Tool/i`).
- V8 above: automate with Playwright `evaluate()` to assert `clip-path` contains `polygon`

---

## HOT-004 — Config-driven topics + Suggest link
**Change:** Extracted hardcoded `topics` array from `hot-topics.js` into `hot-topics.config.json`. Added `lastReviewed` field and quarterly review cadence comment. Added "Suggest a topic" link above the card grid pointing to a new GitHub Issue template (`.github/ISSUE_TEMPLATE/suggest-hot-topic.md`).

**Files:** `accessibility-resource/src/pages/hot-topics.config.json` (new), `accessibility-resource/src/pages/hot-topics.js`, `accessibility-resource/src/pages/HotTopics.module.css`, `.github/ISSUE_TEMPLATE/suggest-hot-topic.md` (new)  
**Date:** 2026-06-24  
**Status:** ⬜ Awaiting verification — run `npm run build && npm run serve` from `accessibility-resource/` first.

### Config integrity tests (manual)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| C1 | Open `hot-topics.config.json`, verify all 18 entries have `label`, `type`, and `link` fields | No missing fields; `type` values are one of: `tool`, `concept`, `protocol`, `use` | ⬜ |
| C2 | Add a temporary test topic to `hot-topics.config.json`, rebuild, load `/hot-topics` | New card appears in the grid; count in live region increases by 1 | ⬜ |
| C3 | Remove the test topic from config, rebuild | Card is gone; count returns to 18 | ⬜ |
| C4 | Open `hot-topics.config.json`, confirm `lastReviewed` is a valid ISO date | Value is `"2026-06-24"` or later | ⬜ |

### Suggest link tests (manual)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| S4 | Browse to the "Suggest a topic" link with NVDA in reading mode | Announces "Suggest a topic, link" — no surrounding punctuation or stray characters read aloud | ⬜ |
| S5 | Click the "Suggest a topic" link | Opens GitHub new-issue page with "Suggest a Hot Topic" template pre-selected, title pre-filled with `[Hot Topic] `, labels `hot-topics` and `content` pre-applied | ⬜ |

### Issue template tests (manual — one-time)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| T1 | Check `.github/ISSUE_TEMPLATE/suggest-hot-topic.md` exists | File present with correct frontmatter (`name`, `about`, `title`, `labels`) | ⬜ |
| T2 | Open a real GitHub Issue using the template | Checkboxes render correctly; all four type options present (Tool, Concept, Protocol, Use Case) | ⬜ |

### Open issues
_None identified yet — pending verification._

### Automation notes (defer to e2e redesign pass)
_No new automated tests added for this change. Candidates to evaluate during the e2e redesign:_
- C5: assert card count equals `config.topics.length` (import JSON at test time — also catches malformed JSON at load)
- C6: assert every topic label from config renders as a visible link (thorough but brittle if topics change frequently)
- C7: assert at least one card of each type is present via CSS class (ties tests to class naming — evaluate stability)
- C8: assert live region on load contains the config topic total (low cost, high signal)
- S1: assert "Suggest a topic" link is visible
- S2: assert link href contains the GitHub Issues URL + template param
- S3: assert link is keyboard-focusable
- C2/C3 (edit → rebuild → verify): not automatable without a mid-test build step; keep manual.
- S5: requires a live GitHub session; keep manual.

---

_Add a new section here after each change following the same format._

## GUIDE-001 — Guide Me preview page (unlinked)
**Change:** New page `/guide-me` (not in any menu, `noindex`, not in the sitemap) that asks the agent service on Vercel and shows the answer with links.

**Files:** `accessibility-resource/src/pages/guide-me.js`, `GuideMe.module.css`, `guide-me.config.json` (new); `agent/api/chat.py`, `agent/vercel.json`, `agent/site_agent/service.py`, `remote_index.py` (new)  
**Date:** 2026-11-22  
**Status:** Checked locally by Claude with Chromium and the local service (ask, answer, link, focus). Awaiting live checks and screen reader checks below.

### Live and screen reader tests (manual)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| G1 | Open `/accessibility-hub/guide-me/` on the live site | Page loads; "View page source" has `robots` `noindex, nofollow`; `/sitemap.xml` has no `guide-me` | |
| G2 | Ask "How do I start with a screen reader?" | An answer with a link to the Screen Readers page appears in a few seconds | |
| G3 | Same with NVDA and Firefox | The textbox is announced with its label and hint; "Looking through the site" is announced while waiting; the answer is announced when it arrives; focus stays in the textbox | |
| G4 | Navigate with the keyboard only | Tab reaches the textbox, "Ask the guide", then "Start a new conversation"; visible focus on each | |
| G5 | Ask in Spanish: "Como empiezo con un lector de pantalla?" | Answer in Spanish, links to English pages and says they are in English | |
| G6 | Ask "What medicine should I take for a headache?" | Politely declines, no advice | |
| G7 | Zoom to 200 percent and 400 percent | No horizontal scroll, nothing cut off | |
| G8 | Ask 12 questions quickly | After about 10 the page shows "You have asked many questions in a short time" | |

### Automation ideas
- Playwright test with the endpoint mocked: send a question, check the answer, the link and the focus.

## HOME-001 — Homepage cards in light mode
**Change:** In light mode the audience cards are light green (`#e8f3ec`) with a darker border (`#5f8570`) and a light shadow. They were white on a white page. Dark mode keeps its colors.

**Files:** `accessibility-resource/src/pages/index.module.css`  
**Date:** 2026-12-30  
**Status:** Checked locally by Claude on the production build. Awaiting live check below.

### Checks on the local build (Claude, 2026-12-30)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| H1 | Measure text on the cards, light mode | At least 4.5:1 (WCAG 1.4.3) | ✅ Pass: links 5.73:1, "Good places to begin" 7.98:1, summary 14.69:1 |
| H2 | Measure the card border, light mode | At least 3:1 (WCAG 1.4.11) | ✅ Pass: 3.64:1 on the card, 4.14:1 on the page |
| H3 | Switch to dark mode | Same card and border colors as before, no shadow; links at least 4.5:1 | ✅ Pass: links 6.80:1 |
| H4 | Open at 320 px wide, light mode | One column, no horizontal scroll | ✅ Pass |
| H5 | Full Playwright suite | No failures | ✅ Pass: Chromium 67 passed; Firefox 48 passed, 19 skipped (axe runs in Chromium only) |

### Live tests (manual)
| # | Steps | Expected | Pass/Fail |
|---|-------|----------|-----------|
| H6 | Open the live homepage in light mode, then switch to dark mode | Cards stand out from the page in both | |
| H7 | Tab through the card links in light mode | Focus is clearly visible on the green cards | |
