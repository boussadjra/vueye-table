# Beta acceptance matrix

Run against the built application, not only the development server. Record OS, Node, browser,
Nuxt, Vue and all six package versions. Start each persistence test with a known stock revision.

## Repeatable browser checks

1. **Orders:** wait for 100 rows. Load the next page and confirm the count grows without duplicates.
   Select an order and open its detail. Search `Atlas`, immediately replace it with `مكتبة الأفق`,
   then sort Value descending. Every returned row must belong to the last query. Search a missing
   reference for an empty state. Queue an outage, load another page and retry; existing rows remain.
2. **Inventory:** change `stock-1` quantity, check pending count, undo/redo, then save and reload.
   The new quantity persists and the revision increments. Paste `-1` into quantity and try a reserved
   quantity above on-hand stock; both must report an issue without changing the source. Enter an
   existing SKU, then a new one while its slow check is pending; the old response must not win.
3. **Conflict:** load stock in two tabs. Save a change to `stock-1` in tab A. Attempt to save tab B's
   old revision. The server returns 409 and tab B keeps its pending edits. Reload explicitly before
   retrying. Also edit while the one-second save is pending: the newer edit must remain pending.
4. **Row operations and export:** add a unique stock item, edit/save/reload it, remove it/save/reload,
   and undo an unsaved insertion/deletion. Enter `=1+1` in Product and export CSV; formula text is
   escaped. Copy/paste a mixed valid/invalid range and inspect both recovery issues and valid cells.
5. **Virtual stress:** choose Stress 100,000 rows. Focus the grid, Ctrl+End to its last row/column,
   Ctrl+Home back, edit the final quantity, move with Tab/PageUp/PageDown and extend ranges with
   Shift. Scroll while an editor is open. The focused cell remains mounted, input stays immutable,
   and the DOM contains a bounded window rather than 100k rows or all 24 columns.
6. **Locations:** expand Algiers and Aisle 1, select a parent, deselect one bin and inspect the mixed
   checkbox. Queue a branch outage and retry. Collapse while loading, navigate away and return.
   Search already-loaded bins with each context mode; inspect hierarchy and keyboard navigation.
7. **Receiving:** start 1k deliveries, verify exact final count and Arabic/accented text. HTML notes
   remain text. Start 10k, stop early, then check server connections: zero. Restart repeatedly and
   navigate away during a feed; no old feed may append to the new session. Test a failed connection.
8. **Presentation and SSR:** directly load all four routes. Inspect browser errors for hydration
   mismatches. Use keyboard only through navigation, search, editors and retry. Inspect desktop
   1440px and mobile 390px in light/dark modes: page chrome fits; wide tables scroll internally.

## Recorded run

2026-10-09: Windows, Node 24.18.0, pnpm 11.17.0, Nuxt 4.6.0, Vue 3.5.43, six npm packages
3.0.0-alpha.10. Browser interaction checks used the Codex Chromium browser.

| Check                                                                                                                                            | Result                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Strict Nuxt types, seven engine/SQLite tests, production build                                                                                   | Passed                                                                                                        |
| Four SSR HTTP routes, 100k cursor/search, 503 retry, persistent save, 409/422 rejection, lazy HTTP branches, 1k Unicode stream and abort cleanup | Passed against an isolated production server/database                                                         |
| Cursor append, rapid Arabic search, descending sort, detail/selection, outage/retry                                                              | Passed in Chromium                                                                                            |
| Edit, undo/redo, save/refetch, invalid quantity/row constraint, HTTP SKU rejection/recovery, partial paste                                       | Passed in Chromium                                                                                            |
| Stale revision after competing clerk and actual two-tab save                                                                                     | 409 observed; pending edit retained                                                                           |
| Newer edit during the one-second save                                                                                                            | Passed; newer edit remained pending after submitted batch saved                                               |
| Insert/save/refetch; keyboard deletion, undo/redo/save/refetch                                                                                   | Passed in Chromium                                                                                            |
| Downloaded CSV with Product `=1+1`                                                                                                               | Passed; 2,000 exported rows and formula escaped as `'=1+1`                                                    |
| 100k × 24 virtual grid, Ctrl+End/Home, final-row edit                                                                                            | Passed; observed 12 mounted data rows / 132 data cells at Ctrl+End, 9 / 81 at Ctrl+Home                       |
| Lazy failure/retry, warehouse/aisle/bin loading, mixed descendant selection                                                                      | Passed in Chromium                                                                                            |
| Tree roving focus and ArrowRight branch expansion                                                                                                | Passed; complete keyboard-only traversal remains pending                                                      |
| 1k receiving completion, multilingual/literal HTML notes, early 10k stop and connection check                                                    | Passed; stopped connection count zero                                                                         |
| Four routes at 1440px and 390px in light/dark, plus 1280px window; console inspection                                                            | Page chrome fits, wide data scrolls internally; no captured console errors/warnings                           |
| Accessible utility-column counts/indices                                                                                                         | Failed: [#111](https://github.com/boussadjra/vueye-table/issues/111)                                          |
| Pointer row removal in virtual grid                                                                                                              | Failed: [#112](https://github.com/boussadjra/vueye-table/issues/112); keyboard removal works                  |
| Changing the public treeFilter prop after mount                                                                                                  | Failed: [#113](https://github.com/boussadjra/vueye-table/issues/113); strict still displays context ancestors |

`node scripts/reproduce-column-semantics.mjs` is a deliberately failing regression reproducer for
#111. Both a two-column numbered grid and a selectable table report 2 accessible columns while
rendering 3 native columns. It is separate from the application's passing verification command.

Nuxt's Windows renderer fault was resolved in this app with the documented upstream workaround;
it is not attributed to vueye-table. Local 100k engine checks varied with machine load (roughly
0.3–1.2 seconds across runs); these observations are not a performance guarantee.

The consumer's missing CSV download handler was corrected. Receiving options are disabled during
an active session so the displayed total cannot drift from the count requested at its start.
Stop receiving before changing the delivery count or failure option, then start a new session.

Pending: Firefox/WebKit interaction runs, screen-reader acceptance, complete keyboard-only tree
navigation, retained editors while scrolling, and static/dynamic tree-filter mode coverage after
the prop-change defect is resolved. The HTTP suite proves version conflicts and abort cleanup;
it does not substitute for those remaining rendered interactions. Hosted Windows/Linux consumer
CI is pending the PR run.

Beta remains blocked on all three confirmed defects and the remaining acceptance/release checklist.

## Corrected package candidate

2026-10-09, `fix/warehouse-beta-blockers`: a separate copy of this app installed six locally
packed archives with dependency overrides for the complete group. The archives retain
alpha.10 version metadata but contain the candidate fixes; they are **unpublished** and do
not replace the recorded npm alpha.10 run above or the required published-alpha retest.

- Root `pnpm check` passed: 427 tests with coverage, strict types, docs/playground/package
  builds, boundaries and all six package export checks.
- Candidate `pnpm verify` passed (strict Nuxt types, seven tests and production build).
  `pnpm test:http` passed the full isolated HTTP/SQLite suite.
- #112: first/last inventory row menus stayed within the 120px gutter. Pointer removal and
  undo passed at desktop and 390px in light/dark. Hit testing selected the Remove button;
  the final menu scrolled into view inside the virtual viewport.
- #111: the inventory grid reported nine columns with indices 1–9; the location tree
  reported four columns including selection. Regression tests cover all table utility
  combinations, reordered/hidden columns, grid row numbers and horizontal virtualization.
- #113: changing the mounted location tree from ancestors to strict hid context parents;
  descendants restored loaded children of the matching warehouse. All modes retained
  25 selected locations and the same two branch requests. Clearing search restored saved
  expansion. Core and component tests cover both full surfaces and preserve edit undo.
- An active Product draft survived actual vertical scrolling away and back, committed its
  retained text and undid successfully. Tree ArrowLeft collapsed an aisle, another
  ArrowLeft focused its parent, and ArrowRight focused the open parent's first child.
- No captured Chromium console errors occurred during these candidate interactions.

Release target: **3.0.0-beta.1**. [PR #115](https://github.com/boussadjra/vueye-table/pull/115)
contains the consumer and three fixes. Its published alpha.10 consumer workflow passed on
both Windows and Linux at `b7d0e49`; the root CI lint failure was reproduced without generated
Nuxt types and corrected with checked fixture lookups. The final local `pnpm check` passed
430 tests and all build/type/export checks with patched test tooling and the vulnerable
release-tool dependency chain removed.

Still pending: PR merge, corrected published-alpha pins/retest, Firefox/WebKit,
screen-reader acceptance and the complete keyboard-only matrix. Local candidate results
do not mark the beta gate complete.

## Published corrected alpha

2026-10-09: PR #115 and the alpha.11 Version PR #116 are merged. All six packages
`3.0.0-alpha.11` are published on npm with provenance; the GitHub prerelease is
[v3.0.0-alpha.11](https://github.com/boussadjra/vueye-table/releases/tag/v3.0.0-alpha.11).
Issues #111, #112 and #113 are closed. This supersedes the pending merge/publication steps above.

This app now pins all six exact npm alpha.11 versions, without source aliases or packed-archive
overrides. Its strict Nuxt types, seven engine/SQLite tests, production build and isolated HTTP
acceptance passed on Windows. The original column-count reproducer now passes: the numbered
grid and selectable table each report three accessible columns and render three columns.
The repository gate passed 430 tests with coverage and all type, build, boundary and export checks.

The consumer adds 36 hosted browser cases across Chromium, Firefox and WebKit: pointer row
menus at 1280px/390px in light/dark on the first/last stock rows; dynamic tree search contexts
with retained selection/branches and keyboard traversal; 100k × 24 virtual navigation; retained
editors during wheel scrolling; and multilingual receiving/stream cleanup. These cases are
prepared but their hosted result is still pending. Each browser run owns a temporary SQLite
database and does not change an operator's stored stock.

A manual screen-reader session remains unrun. Automated accessibility attributes and keyboard
checks do not substitute for that session; retain this limitation in the beta release notes.

The first hosted browser run ([37953525615](https://github.com/boussadjra/vueye-table/actions/runs/37953525615))
passed 27/36 cases across the three browsers. All first/last-row menu combinations and 100k × 24
navigation passed. End navigation lost focus in a virtual tree (#118); pointer grid focus could
move the target between clicks or blur an editor (#119). Both were fixed in PR #120, with three
regressions that failed before the fixes and a passing 433-test repository gate. The receiving
case used an incorrect exact label selector, corrected to the visible combobox role/name. The
editor case now checks the initial cell value and no pending save while scrolling; successive
wheel events account for Firefox's bounded per-event motion without weakening draft retention.

2026-10-09: all six alpha.12 packages and the GitHub prerelease are published. Each npm version
has SLSA provenance metadata. The app's own lockfile resolves all six exact versions from npm,
and their installed manifests were checked. The repository gate passed again with 433 tests.
The alpha.12 consumer passed strict Nuxt types, seven SQLite/engine tests, production build,
isolated HTTP acceptance and the original column-count reproducer locally on Windows.
The [alpha.12 hosted run](https://github.com/boussadjra/vueye-table/actions/runs/37960359675)
passed Windows/Linux application checks and 35/36 browser cases. The tree focus fixes passed in
all three engines. Chromium retained the correct editor and draft with no pending save, but two
return wheel events stopped at 112px instead of the test's assumed less-than-100px position.
The test now uses a bounded sequence of actual wheel events, checking draft retention at each
step and requiring the viewport to reach exactly zero before commit and undo. The next hosted
result remains pending; this failed run is not counted as full acceptance.

The [second alpha.12 browser run](https://github.com/boussadjra/vueye-table/actions/runs/37960976213)
also passed 35/36: Chromium and Firefox completed editor commit/undo, while WebKit's two outward
wheel events stopped at 273px, below the assumed 500px. Both directions now use bounded, sequential
wheel input aimed at the viewport, require travel beyond two viewport heights and return to zero,
and assert the unchanged draft and zero pending saves after every step. The helper passes the
existing sequential-operation lint rules. No further framework defect is confirmed by these
wheel-distance failures.

## Corrected alpha acceptance and beta promotion

The [final alpha.12 consumer run](https://github.com/boussadjra/vueye-table/actions/runs/37963069703)
passed Windows/Linux application checks and all **36/36 Chromium, Firefox and WebKit cases**
at `8a80995`. There were no retries. Pointer menus, lazy context/selection and tree focus,
100k × 24 bounded navigation, correct editor identity/draft retention/commit/undo, and Unicode
receiving with connection cleanup all passed. [Root CI](https://github.com/boussadjra/vueye-table/actions/runs/37963069960)
passed at the same commit; the full local gate passed 433 tests with coverage, types, builds,
boundaries and package export checks.

## Published beta.1 acceptance

2026-10-09: [PR #122](https://github.com/boussadjra/vueye-table/pull/122) merged the beta promotion.
The [release workflow](https://github.com/boussadjra/vueye-table/actions/runs/37966067677) passed
and published all six packages at **3.0.0-beta.1**, with Changesets in beta pre mode and reviewed
changelog entries. Each exact npm version, SLSA provenance metadata, tarball download and
`beta` dist-tag was verified; `latest` remains alpha.12. The
[GitHub prerelease](https://github.com/boussadjra/vueye-table/releases/tag/v3.0.0-beta.1) is published.
The app's own lockfile installs the exact beta group from npm; all six installed manifests were
checked. Strict Nuxt types, seven SQLite/engine tests, the production build, isolated HTTP stress
acceptance and the column-count reproducer passed locally on Windows. The full repository gate
passed 433 tests with coverage, strict types, builds, boundaries and package export checks.
The [published-beta consumer run](https://github.com/boussadjra/vueye-table/actions/runs/37967992595)
passed Windows/Linux checks and all **36/36 Chromium, Firefox and WebKit cases** at `3f49936`,
with zero retries. The [repository CI](https://github.com/boussadjra/vueye-table/actions/runs/37967992759)
passed at the same commit. This completes the automated consumer retest of the published beta
group. The manual screen-reader limitation remains unchanged.

## Published RC.1 acceptance

2026-11-05: all six exact npm `3.0.0-rc.1` packages are installed in this independent consumer,
without workspace aliases, local archives or dependency overrides. Installed manifest paths and
versions were checked. This supersedes the fixture's former beta.1 pins, not its historical record.

Environment: Windows 11 25H2 (build 26200.9711), Node 24.22.1, pnpm 11.17.0, Nuxt 4.6.0,
Vue 3.5.43, Playwright 1.64.0 and axe 4.14.0. Browser engines: Chromium 156.0.8078.4,
Firefox 157.0 and WebKit 27.2 on Windows. WebKit here is an engine test, not a native Safari/iPhone run.

| Check                                                                                                                         | Result                                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Strict Nuxt types, seven SQLite/engine tests and production build                                                             | Passed against the published RC.1 group                                                                                                     |
| Five SSR routes, 100k cursor/search, outage/retry, saves, 409/422 rejection, lazy branches, Unicode streams and abort cleanup | Passed on an isolated production server/database                                                                                            |
| Original utility-column reproducer                                                                                            | Passed: numbered grid and selectable table both expose/render three columns                                                                 |
| Warehouse and layout browser matrix                                                                                           | **54/54 passed**, across Chromium/Firefox/WebKit, with zero retries                                                                         |
| Resizing                                                                                                                      | Pointer preview commits once on release; keyboard arrows/Home/End respect limits in LTR and RTL                                             |
| Layout/grouping                                                                                                               | Both virtual axes retain pinned edges/totals; grid endpoints, weighted aggregates, filtering, collapse, selection and keyboard menus passed |
| Desktop 1440px light / mobile 390px dark                                                                                      | Page chrome stays within the viewport; data and navigation scroll internally                                                                |
| Automated WCAG 2.1 AA audit                                                                                                   | **12/12 failed** on published RC.1, consistently reproducing the two package blockers below                                                 |

The first warehouse run stopped at an obsolete exact `Select row` test selector. RC.1 supplies
numbered labels such as `Select row 2`; the scoped selector was updated before the passing matrix.
This was a consumer-test migration, not a confirmed selection regression.

### Interactive NVDA smoke session

NVDA 2026.3 ran as an approved temporary portable copy, with Microsoft Edge 156.0.4314.58.
The official NV Access executable hash was verified before running it. Actual native input and
NVDA Speech Viewer output were used, rather than inferring speech from DOM attributes.

- Resize Item announced its separator role, current value and keyboard help. In NVDA focus mode
  (`NVDA+Space`), Arrow Right changed 200 to 210; End announced 300 and Home announced 140.
- In grid focus mode, Ctrl+End announced the all-source bottom reference at **row 2007, column 14**.
  Ctrl+Home returned to Priority reference at **row 2, column 2**. Structural group rows remain in
  presentation indices while keyboard coordinates address data cells.
- North's disclosure announced its 500-row group and collapsed state. Space expanded it again,
  with the changed expanded state announced.

These scoped checks passed. NVDA was stopped after the session. This is not a comprehensive
end-user usability study or acceptance for JAWS, VoiceOver, every browser, or native devices.
The current Linux hosted consumer matrix has not been rerun for RC.1 in this acceptance session.

### Confirmed package blockers and unpublished correction

1. Spreadsheet sort buttons omit visible A/B column letters from their accessible names
   (`label-content-name-mismatch`). The correction includes letter, header and translated next
   sort action, and follows the current display order. Its regression failed before the fix and
   passed afterward.
2. The loading body's `opacity: 0.55` fades loading text and retained rows. The initial light
   loading state measured **2.21:1**, below the 4.5:1 requirement (`color-contrast`). The correction
   removes the body fade while retaining the progress indicator and busy state.

The same automated audit failed in all three engines and both themes against published RC.1.
A separate consumer copy then installed a locally packed **unpublished styled correction** through
an explicit workspace override; its types, seven tests and production build passed, and the same
**12/12 accessibility cases passed** across all three engines and both themes. Candidate captures
identify that override visibly. They do not certify the immutable published RC.1 distribution.

The main consumer still pinned RC.1 during this run, so its published-package audit continued to
report both blockers. RC.2 ships the correction recorded in `.changeset/rc-accessible-sort-loading.md`.

### Separate WCAG 2.2 target-size investigation

An exploratory WCAG 2.2 scan flagged a row-action summary partially covered by the sticky bottom
reference row in the virtual layout table: its unobscured fragment was about 69.4 by 10.4 pixels.
The automated gate above covers WCAG 2.1 AA rules. This sticky intersection is tracked separately
from the sort-name and contrast findings.

## Published RC.2 acceptance

2026-12-01 on Windows with Node 24.22.1 and Playwright 1.64.0. All six dependencies resolved to
the exact npm `3.0.0-rc.2` packages. The example used its own lockfile, published dependencies,
and temporary databases for HTTP and browser tests.

| Check                                                              | Result                                                                                                      |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Nuxt production build, application and dependency regression tests | Build passed, 10/10 tests passed                                                                            |
| HTTP acceptance                                                    | Passed across all five SSR routes, including save and recovery, cursor and lazy loading, and stream cleanup |
| Browser interactions                                               | 54/54 passed with zero retries in Chromium 156, Firefox 157, and WebKit 27.2                                |
| Automated WCAG 2.1 AA audit                                        | 12/12 passed across the three engines in light and dark modes                                               |

The published retest confirms the earlier sort-name and loading-contrast corrections. A separate
browser fixture loaded the current workspace source and recreated the sticky intersection. In all
three engines, focusing the affected row action increased its unobscured height from about 10 px
to at least 26 px with the measured scroll padding. That geometry check is scoped to keyboard focus
in the fixture. Manual screen-reader, native-device, and broader WCAG 2.2 acceptance remain open.
