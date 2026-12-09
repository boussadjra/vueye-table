# @vueye-table/vue

## 3.0.0-rc.4

### Patch Changes

- Updated dependencies [367da91]
  - @vueye-table/core@3.0.0-rc.4

## 3.0.0-rc.3

### Patch Changes

- 9c53317: Show keyboard focus on spreadsheet entry and in forced colors. Include expanded details in
  accessible row coordinates and announce multi-column sort order with stable button names. Add a
  column-width field, accessible scroll viewports, and native controls that follow the table theme.
- Updated dependencies [9c53317]
  - @vueye-table/core@3.0.0-rc.3

## 3.0.0-rc.2

### Patch Changes

- @vueye-table/core@3.0.0-rc.2

## 3.0.0-rc.1

### Release candidate

Promote the beta.9 implementation to the first 3.0 release candidate without another public API change. Keep all six packages on 3.0.0-rc.1; documented APIs are frozen for final application validation.

## 3.0.0-beta.9

### Patch Changes

- @vueye-table/core@3.0.0-beta.9

## 3.0.0-beta.8

### Patch Changes

- f9d38a2: Refresh package READMEs and guides for the current beta, including grouping, pinning, resizing,
  virtualization and Nuxt composition. Synchronize current-release references and the npm README
  during version bumps, while preserving historical release and consumer-acceptance records.
- Updated dependencies [f9d38a2]
  - @vueye-table/core@3.0.0-beta.8

## 3.0.0-beta.7

### Minor Changes

- af9d1ce: Render accessible group rows, aligned aggregate cells/footers and sticky pinned row regions.
  Add grouping/expansion/pinning models, group ordering controls, pin actions and inherited theme
  tokens. Keep grid coordinates on data cells while virtualized presentation rows are keyed,
  measured and counted separately from engine rows.
  Keep toolbar dropdowns above sticky headers, pinned rows and pinned-column intersections.
- bf97b81: Add row pinning with top/bottom key arrays, `pinRow`, separate snapshot regions and a unified
  `gridRows` visual coordinate space. Pins stay outside centre pagination; `keepPinnedRows`
  controls filter visibility. Selection, clipboard, edits, drafts, streams and exports preserve
  row identity across regions. Client stale keys are pruned with issues; manual tables retain
  unresolved keys until the host supplies their records. Tree pins show alone at their depth.

  Complete TableState literals must add `rowPinning: { top: [], bottom: [] }`. Partial patches
  remain compatible. Custom renderers use topRows/rows/bottomRows and gridRows; built-in pinned-row
  components remain follow-up work. In manual tables, rowCount is the server's centre total.

- 4d2821d: Expose reactive layout state and operations on table/grid bindings, accept reactive layout
  options without controlled-state callback echoes, and virtualize centre columns while retaining
  both pinned edges. Preserve logical column coordinates, keyed anchoring and grouped-row measurements.

### Patch Changes

- 2729011: Add opt-in accessible column resize handles with CSS preview and one commit on pointer release.
  Render sticky pinned cells and leading utility columns, expose sizing/pinning models on full
  components, and add pin choices and theme tokens. Support pinned virtual columns in native tables
  and normalize RTL horizontal scrolling.
- Updated dependencies [2729011]
- Updated dependencies [af9d1ce]
- Updated dependencies [bf97b81]
  - @vueye-table/core@3.0.0-beta.7

## 3.0.0-beta.6

### Minor Changes

- 10f72f3: Add nested row grouping and filtered-leaf aggregation to flat client tables. Group state,
  expansion, selection, pagination, editing, streaming and grouped export share one memoized
  model. Columns support bucketing, numeric and custom aggregates, and subtotal formatting.
  Invalid input and callback failures recover with TableIssues.

  Complete TableState literals must add `grouping: []` and `expandedGroups: true`. The
  TableRenderItem union gains `kind: "group"`; renderers must narrow the kind before reading
  `row` or `rowIndex`. Partial state patches remain compatible. Manual tables forward state
  without aggregating server pages; trees ignore grouping with an issue. Built-in group rows
  and controls remain follow-up work; the runnable example uses a custom body.

### Patch Changes

- Updated dependencies [10f72f3]
  - @vueye-table/core@3.0.0-beta.6

## 3.0.0-beta.5

### Minor Changes

- 0eaab48: Add logical column pinning with `columnPinning` state, `pinned` and `pinnable` column options,
  and `pinColumn(id, "start" | "end" | false)`. Snapshots expose effective pinned widths, offsets,
  and boundary markers while preserving one display order for navigation, copy/paste and export.
  Hidden pins take no width; resizing updates offsets without rerunning the row pipeline.
  `moveColumn` clamps moves to the current pin region. Invalid pins recover with `TableIssue`s.

  Complete `TableState` literals must add `columnPinning: { start: [], end: [] }`; patches remain
  compatible. Vue forwards the operation and exposes the new snapshot fields. Built-in sticky
  component rendering and centre-only horizontal virtualization remain follow-up work.

### Patch Changes

- Updated dependencies [0eaab48]
  - @vueye-table/core@3.0.0-beta.5

## 3.0.0-beta.4

### Minor Changes

- ba76f38: Add column widths to the table state. `TableState.columnSizing` holds the widths a user gave
  columns, by id; `resizeColumn` and `resetColumnSize` change it, keeping widths within the new
  `maxWidth` option and `minWidth`, and skipping columns marked `resizable: false`. Snapshot columns
  carry the width to draw in `width`, plus `defaultWidth`, `maxWidth`, `resizable`, and `isResized`.
  Invalid, unknown, or non-resizable entries are ignored and reported as `invalid_column_size`,
  `unknown_column`, or `column_not_resizable`. Resizing re-runs no row pipeline stage. Complete
  `TableState` literals must now include `columnSizing: {}`. The Vue binding forwards both
  operations.

### Patch Changes

- 18b07e7: Publish each beta on both the `beta` and `latest` npm channels so default installs receive the
  current beta across all six packages. Repair missing or outdated release tags when the publisher
  is re-run, without republishing versions that already exist. An explicit `--tag` updates only
  that channel. Trusted publishing for tag updates requires npm 11.21.0 or newer and **Allow npm
  dist-tag** enabled for each package's trusted publisher.
- ba76f38: Keep virtual column sizes in sync with effective column widths after resizing, resetting,
  controlled state updates, and column definition changes. Discard only measurements whose column
  width changed, including changes made while hidden, and preserve other measurements and scroll
  anchoring. Explicit widths take precedence over the column estimate.

  The core virtualizer's `setOptions` accepts an optional second array of keys whose cached
  measurements should be discarded while reconfiguring layout.

- Updated dependencies [18b07e7]
- Updated dependencies [ba76f38]
- Updated dependencies [ba76f38]
  - @vueye-table/core@3.0.0-beta.4

## 3.0.0-beta.3

### Patch Changes

- @vueye-table/core@3.0.0-beta.3

## 3.0.0-beta.2

### Minor Changes

- e82ef3e: Let a host speak its own language and wear its own theme. Every word the components show or announce now comes from `TableMessages`, passed through a `messages` prop or `VueyeTablePlugin` options, with counts written in a `locale` that also orders text. Search and text filters read text through `normalizeText`, by default `foldText`, which ignores case, accents and Arabic letter shapes. Theme defaults sit at zero specificity on the outermost themed element so host tokens win and toolbars inherit them, and `theme="inherit"` declares no colors. A `header.<id>` slot now keeps click-to-sort and receives `{ column, sort, toggleSort }`. Arrow keys and the collapsed-row chevron mirror right to left. State `update:*` events are typed, `VueyeTableExposed` types the template ref, and the Nuxt module's declaration names its types.

### Patch Changes

- Updated dependencies [e82ef3e]
  - @vueye-table/core@3.0.0-beta.2

## 3.0.0-beta.1

### First 3.0 beta

- Promote the corrected alpha.12 package group to the beta channel. All six public packages share `3.0.0-beta.1`; install the exact version or the npm `beta` tag.
- Record the documented layered API contract for application feedback: immutable data updates, typed editing and validation, virtual table/grid surfaces, lazy trees and streaming. See the [beta contract](https://vueye-table-docs.vercel.app/guide/beta) and [migration guide](https://vueye-table-docs.vercel.app/guide/upgrading-from-2) for applications upgrading from 2.x.
- Include the warehouse fixes for accessible utility-column coordinates, pointer row-action menus inside virtual viewports, and reactive tree search context with retained branches, selection and edits.
- Keep keyboard focus through virtual tree Home/End navigation and prevent grid pointer focus from moving cells between clicks or blurring newly mounted editors.
- The independent warehouse consumer exercises npm packages with SQLite, persistent server saves/conflicts, 100k rows, lazy HTTP branches and multilingual receiving streams. See its [acceptance log](https://github.com/boussadjra/vueye-table/blob/main/examples/operations-desk/ACCEPTANCE.md) for the exact tested versions and browser results.
- Corrected npm alpha.12 passed strict application checks on Windows/Linux, the 433-test repository gate, and [all 36 Chromium/Firefox/WebKit interaction cases](https://github.com/boussadjra/vueye-table/actions/runs/37963069703). Retest the consumer against the published beta group after promotion.

Beta remains a prerelease. A manual screen-reader session has not been run; automated attributes and keyboard checks do not establish assistive-technology acceptance or production readiness.

## 3.0.0-alpha.12

### Patch Changes

- @vueye-table/core@3.0.0-alpha.12

## 3.0.0-alpha.11

### Patch Changes

- ff20492: Apply treeFilter changes after mounting VueyeTable and VueyeGrid without replacing the engine or clearing loaded children, edits, selection or expansion. Core exposes setTreeFilter(mode), and useDataTable accepts a ref or getter for treeFilter.
- Updated dependencies [ff20492]
  - @vueye-table/core@3.0.0-alpha.11

## 3.0.0-alpha.10

### Minor Changes

- d90554a: Add inline table cell/row editing, typed and custom grid editors, validation feedback,
  dirty/revert and row actions. Preserve unchanged row projections during edits and expose
  shared editor primitives through the component layers and optional Nuxt registration.

### Patch Changes

- Updated dependencies [d90554a]
  - @vueye-table/core@3.0.0-alpha.10

## 3.0.0-alpha.9

### Minor Changes

- 7a0c4d0: Add accessible tree disclosure and detail-row components across all UI layers, including full-component tree callbacks, controlled expansion, lazy-load recovery, retained details, keyboard navigation and virtual rendering. Preserve unrelated cell-slot renders and enforce the package HTML content boundary.

### Patch Changes

- Updated dependencies [7a0c4d0]
  - @vueye-table/core@3.0.0-alpha.9

## 3.0.0-alpha.8

### Minor Changes

- 26b01b1: Add cancellable reactive sources and cursor loading to Vue bindings and table/grid components,
  with frame-coalesced Vue snapshots, mount-deferred SSR startup, virtual-end loading, live status,
  retry controls and loading sentinels. Initial data is optional for managed sources.

### Patch Changes

- @vueye-table/core@3.0.0-alpha.8

## 3.0.0-alpha.7

### Minor Changes

- dbe98ec: Add typed shallow Vue row drafts, plain expanded/pendingChanges accessors, native lazy-load cancellation, keyed grid editing and safe editor metadata resolution. Pending core edits now expose a final completion promise and optional row identity expectations protect draft batches against newer data.

### Patch Changes

- Updated dependencies [dbe98ec]
  - @vueye-table/core@3.0.0-alpha.7

## 3.0.0-alpha.6

### Minor Changes

- a39786b: Add opt-in table and grid virtualization with native spacers, aligned virtual columns, stable logical indices, active-cell/editor retention, deterministic SSR windows and viewport-aware keyboard navigation. Expose headless viewport/column composition, offscreen layout lookup and Vue scroll margins; forward props through styled/full components and register the new Nuxt layer components.

### Patch Changes

- Updated dependencies [a39786b]
  - @vueye-table/core@3.0.0-alpha.6

## 3.0.0-alpha.5

### Minor Changes

- 5598ba8: Add incremental append, keyed upsert and source removal, cancellable async streaming, load metadata and readonly array views. Protect local edits and pending validation from source conflicts, retain incoming data through undo/redo, and forward ingestion operations through useDataTable.

### Patch Changes

- Updated dependencies [5598ba8]
  - @vueye-table/core@3.0.0-alpha.5

## 3.0.0-alpha.4

### Minor Changes

- 7f2183e: Add cell and row validation, held or optimistic async batches, enforced editor constraints, undoable tree-aware row operations, and pending changes with save/revert baselines. Expose immutable row issue/dirty metadata and forward the new operations through useDataTable.

### Patch Changes

- Updated dependencies [7f2183e]
  - @vueye-table/core@3.0.0-alpha.4

## 3.0.0-alpha.3

### Minor Changes

- b84f815: Add nested and adjacency trees with sibling sorting, hierarchical filtering, root or row pagination, cascading selection, immutable child edits, visible-tree exports, and cancellable lazy children. Preserve injected native signal types through the Vue binding and reuse virtual row keys across branch toggles.

### Patch Changes

- Updated dependencies [b84f815]
  - @vueye-table/core@3.0.0-alpha.3

## 3.0.0-alpha.2

### Minor Changes

- b11b290: Add keyed row expansion state, atomic expansion operations, eligible/open row flags and a shared data/detail render-item model. Preserve pipeline memoization on unrelated state changes, report malformed expansion inputs, and forward expansion operations through the Vue binding.
- 0c7186c: Add standalone reactive row and column virtualizers with deterministic SSR windows, mounted element observation, keyed measurements, scroll anchoring, keyboard focus integration and effect-scope cleanup. Expose the table through the grid binding for horizontal layout integration.

### Patch Changes

- bc81c20: Escape formula-like CSV/TSV cells and headers by default. This changes exported text beginning
  with formula prefixes; pass `escapeFormulas: false` to retain literal output. Finite numeric
  values formatted as numbers stay numeric. Clipboard copies keep their existing default and
  accept `escapeFormulas: true` through table and grid bindings.

  Reject prototype-sensitive column paths with `unsafe_path` issues, and copy only own
  properties in path writes. Safe inherited getters remain readable. `setPath` leaves unsafe
  writes unchanged and accepts an optional issue callback.

  Bound paste parsing to the visible destination and `pasteLimit` budgets (100,000 fields and
  5,000,000 UTF-16 code units by default). Excess input reports `paste_truncated`; incomplete
  fields at the character limit are not applied. Invalid limits recover to defaults with
  `invalid_paste_limit` issues.

- Updated dependencies [bc81c20]
- Updated dependencies [b11b290]
- Updated dependencies [8885afc]
  - @vueye-table/core@3.0.0-alpha.2

## 3.0.0-alpha.1

### Major Changes

- 03b46ee: Rewrite vueye-table as a layered framework: a framework-independent engine, Vue composables,
  headless components, styled components, and the complete `VueyeTable` and `VueyeGrid`. See
  `docs/guide/upgrading-from-2.md`.

### Patch Changes

- 0b505e9: Fix range filters with bounds typed as text (`{ min: "10" }`, `{ min: "2024-01-01" }`) against
  number and date values, and let a range with no bounds pass empty cells. Pasting into an empty
  column reads each cell's type once per column instead of once per cell.

  `useDataGrid` keeps its selection on cells that still exist after a search, filter, or page change
  shrinks the grid. `VueyeGrid` no longer resets a page size the user picked when the parent
  controls `page`, and emits `update:pageSize`, `update:filters`, `update:hiddenColumns`, and
  `state-change` like `VueyeTable`. `VueyeTable` shows `loading-text` (or a `loading` slot) instead of
  the empty state while loading with no rows. The column menu closes on Escape and when focus
  leaves it.

  New: `cell.<column id>` slots on `VueyeGrid` and `VtGrid`, a `cell` slot and `rowIndex` and
  `columnIndex` props on the headless grid, and `GridCellSlotProps`.

  `VueyeTable` gains a `status` slot to rewrite the "1–10 of 57 rows" line, shows `loading-text`
  there too while the first page loads, and types `row-count` as `number | undefined`.

- Updated dependencies [03b46ee]
- Updated dependencies [0b505e9]
  - @vueye-table/core@3.0.0-alpha.1
