# vueye-table

## 3.0.0-rc.4

### Patch Changes

- 367da91: Fix: the grid's leading header cell (`th.vt-row-number`) now holds its name (the locale's
  `rowNumber`, `rowActions` or `details`) as visually hidden text instead of an `aria-label`, so
  axe no longer reports `empty-table-header`. `VueyeTable`'s details header (`th.vt-expansion-cell`)
  gets the same treatment, and its single-selection header (`th.vt-selection-cell` with
  `selectable: "single"`), which was empty, now reads the new optional `selection` message
  ("Selection"). `style.css` adds a `vt-sr-only` class for visually hidden text.
- Updated dependencies [367da91]
  - @vueye-table/core@3.0.0-rc.4
  - @vueye-table/styled@3.0.0-rc.4
  - @vueye-table/headless@3.0.0-rc.4
  - @vueye-table/vue@3.0.0-rc.4

## 3.0.0-rc.3

### Patch Changes

- 9c53317: Show keyboard focus on spreadsheet entry and in forced colors. Include expanded details in
  accessible row coordinates and announce multi-column sort order with stable button names. Add a
  column-width field, accessible scroll viewports, and native controls that follow the table theme.
- Updated dependencies [9c53317]
  - @vueye-table/core@3.0.0-rc.3
  - @vueye-table/vue@3.0.0-rc.3
  - @vueye-table/headless@3.0.0-rc.3
  - @vueye-table/styled@3.0.0-rc.3

## 3.0.0-rc.2

### Patch Changes

- Updated dependencies [30e723f]
  - @vueye-table/styled@3.0.0-rc.2
  - @vueye-table/core@3.0.0-rc.2
  - @vueye-table/vue@3.0.0-rc.2
  - @vueye-table/headless@3.0.0-rc.2

## 3.0.0-rc.1

### Release candidate

Promote the beta.9 package group to the first 3.0 release candidate without another public API change. Includes column sizing and logical pinning, native grouping and aggregation, pinned rows, completed examples, and the resize-handle hit-area fix. Documented APIs are frozen for final application validation; published-candidate consumer and manual screen-reader acceptance remain pending.

## 3.0.0-beta.9

### Patch Changes

- Updated dependencies [d0b2d35]
  - @vueye-table/styled@3.0.0-beta.9
  - @vueye-table/core@3.0.0-beta.9
  - @vueye-table/vue@3.0.0-beta.9
  - @vueye-table/headless@3.0.0-beta.9

## 3.0.0-beta.8

### Patch Changes

- f9d38a2: Refresh package READMEs and guides for the current beta, including grouping, pinning, resizing,
  virtualization and Nuxt composition. Synchronize current-release references and the npm README
  during version bumps, while preserving historical release and consumer-acceptance records.
- Updated dependencies [f9d38a2]
  - @vueye-table/core@3.0.0-beta.8
  - @vueye-table/vue@3.0.0-beta.8
  - @vueye-table/headless@3.0.0-beta.8
  - @vueye-table/styled@3.0.0-beta.8

## 3.0.0-beta.7

### Minor Changes

- 2729011: Add opt-in accessible column resize handles with CSS preview and one commit on pointer release.
  Render sticky pinned cells and leading utility columns, expose sizing/pinning models on full
  components, and add pin choices and theme tokens. Support pinned virtual columns in native tables
  and normalize RTL horizontal scrolling.
- af9d1ce: Render accessible group rows, aligned aggregate cells/footers and sticky pinned row regions.
  Add grouping/expansion/pinning models, group ordering controls, pin actions and inherited theme
  tokens. Keep grid coordinates on data cells while virtualized presentation rows are keyed,
  measured and counted separately from engine rows.
  Keep toolbar dropdowns above sticky headers, pinned rows and pinned-column intersections.

### Patch Changes

- Updated dependencies [2729011]
- Updated dependencies [af9d1ce]
- Updated dependencies [bf97b81]
- Updated dependencies [4d2821d]
  - @vueye-table/core@3.0.0-beta.7
  - @vueye-table/vue@3.0.0-beta.7
  - @vueye-table/headless@3.0.0-beta.7
  - @vueye-table/styled@3.0.0-beta.7

## 3.0.0-beta.6

### Patch Changes

- Updated dependencies [10f72f3]
  - @vueye-table/core@3.0.0-beta.6
  - @vueye-table/vue@3.0.0-beta.6
  - @vueye-table/headless@3.0.0-beta.6
  - @vueye-table/styled@3.0.0-beta.6

## 3.0.0-beta.5

### Patch Changes

- Updated dependencies [0eaab48]
  - @vueye-table/core@3.0.0-beta.5
  - @vueye-table/vue@3.0.0-beta.5
  - @vueye-table/headless@3.0.0-beta.5
  - @vueye-table/styled@3.0.0-beta.5

## 3.0.0-beta.4

### Patch Changes

- 18b07e7: Publish each beta on both the `beta` and `latest` npm channels so default installs receive the
  current beta across all six packages. Repair missing or outdated release tags when the publisher
  is re-run, without republishing versions that already exist. An explicit `--tag` updates only
  that channel. Trusted publishing for tag updates requires npm 11.21.0 or newer and **Allow npm
  dist-tag** enabled for each package's trusted publisher.
- Updated dependencies [18b07e7]
- Updated dependencies [ba76f38]
- Updated dependencies [ba76f38]
  - @vueye-table/core@3.0.0-beta.4
  - @vueye-table/vue@3.0.0-beta.4
  - @vueye-table/headless@3.0.0-beta.4
  - @vueye-table/styled@3.0.0-beta.4

## 3.0.0-beta.3

### Patch Changes

- ac9e73a: New: `row-attrs` on `VueyeTable`, `VueyeGrid` and `VtGrid`, `(item, row) =>` a class, a style, and
  `data-*` and `aria-*` attributes for each body row, read on every render. The row's own attributes
  win on a collision and event handlers are left out. Headless rows take the same through
  `DataTableRow`'s `attributes` prop and `DataGridBody`'s `row-attrs`; `rowAttributes`, `RowAttrs`
  and `RowAttributes` are exported.
- Updated dependencies [ac9e73a]
  - @vueye-table/headless@3.0.0-beta.3
  - @vueye-table/styled@3.0.0-beta.3
  - @vueye-table/core@3.0.0-beta.3
  - @vueye-table/vue@3.0.0-beta.3

## 3.0.0-beta.2

### Minor Changes

- e82ef3e: Let a host speak its own language and wear its own theme. Every word the components show or announce now comes from `TableMessages`, passed through a `messages` prop or `VueyeTablePlugin` options, with counts written in a `locale` that also orders text. Search and text filters read text through `normalizeText`, by default `foldText`, which ignores case, accents and Arabic letter shapes. Theme defaults sit at zero specificity on the outermost themed element so host tokens win and toolbars inherit them, and `theme="inherit"` declares no colors. A `header.<id>` slot now keeps click-to-sort and receives `{ column, sort, toggleSort }`. Arrow keys and the collapsed-row chevron mirror right to left. State `update:*` events are typed, `VueyeTableExposed` types the template ref, and the Nuxt module's declaration names its types.

### Patch Changes

- Updated dependencies [e82ef3e]
  - @vueye-table/core@3.0.0-beta.2
  - @vueye-table/vue@3.0.0-beta.2
  - @vueye-table/headless@3.0.0-beta.2
  - @vueye-table/styled@3.0.0-beta.2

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

- Updated dependencies [275e433]
- Updated dependencies [275e433]
  - @vueye-table/headless@3.0.0-alpha.12
  - @vueye-table/styled@3.0.0-alpha.12
  - @vueye-table/core@3.0.0-alpha.12
  - @vueye-table/vue@3.0.0-alpha.12

## 3.0.0-alpha.11

### Patch Changes

- ff20492: Apply treeFilter changes after mounting VueyeTable and VueyeGrid without replacing the engine or clearing loaded children, edits, selection or expansion. Core exposes setTreeFilter(mode), and useDataTable accepts a ref or getter for treeFilter.
- 28b5650: Include leading selection, details and row-action cells in accessible column counts and indices. Keep data editing coordinates unchanged, including hidden, reordered and horizontally virtualized columns. Custom headless roots and VtTable accept leadingColumns for caller-rendered utility cells.
- Updated dependencies [ff20492]
- Updated dependencies [28b5650]
- Updated dependencies [00f99c5]
  - @vueye-table/core@3.0.0-alpha.11
  - @vueye-table/vue@3.0.0-alpha.11
  - @vueye-table/headless@3.0.0-alpha.11
  - @vueye-table/styled@3.0.0-alpha.11

## 3.0.0-alpha.10

### Minor Changes

- d90554a: Add inline table cell/row editing, typed and custom grid editors, validation feedback,
  dirty/revert and row actions. Preserve unchanged row projections during edits and expose
  shared editor primitives through the component layers and optional Nuxt registration.

### Patch Changes

- Updated dependencies [d90554a]
  - @vueye-table/core@3.0.0-alpha.10
  - @vueye-table/vue@3.0.0-alpha.10
  - @vueye-table/headless@3.0.0-alpha.10
  - @vueye-table/styled@3.0.0-alpha.10

## 3.0.0-alpha.9

### Minor Changes

- 7a0c4d0: Add accessible tree disclosure and detail-row components across all UI layers, including full-component tree callbacks, controlled expansion, lazy-load recovery, retained details, keyboard navigation and virtual rendering. Preserve unrelated cell-slot renders and enforce the package HTML content boundary.

### Patch Changes

- Updated dependencies [7a0c4d0]
  - @vueye-table/core@3.0.0-alpha.9
  - @vueye-table/vue@3.0.0-alpha.9
  - @vueye-table/headless@3.0.0-alpha.9
  - @vueye-table/styled@3.0.0-alpha.9

## 3.0.0-alpha.8

### Minor Changes

- 26b01b1: Add cancellable reactive sources and cursor loading to Vue bindings and table/grid components,
  with frame-coalesced Vue snapshots, mount-deferred SSR startup, virtual-end loading, live status,
  retry controls and loading sentinels. Initial data is optional for managed sources.

### Patch Changes

- Updated dependencies [26b01b1]
  - @vueye-table/vue@3.0.0-alpha.8
  - @vueye-table/headless@3.0.0-alpha.8
  - @vueye-table/styled@3.0.0-alpha.8
  - @vueye-table/core@3.0.0-alpha.8

## 3.0.0-alpha.7

### Patch Changes

- Updated dependencies [dbe98ec]
  - @vueye-table/core@3.0.0-alpha.7
  - @vueye-table/vue@3.0.0-alpha.7
  - @vueye-table/headless@3.0.0-alpha.7
  - @vueye-table/styled@3.0.0-alpha.7

## 3.0.0-alpha.6

### Minor Changes

- a39786b: Add opt-in table and grid virtualization with native spacers, aligned virtual columns, stable logical indices, active-cell/editor retention, deterministic SSR windows and viewport-aware keyboard navigation. Expose headless viewport/column composition, offscreen layout lookup and Vue scroll margins; forward props through styled/full components and register the new Nuxt layer components.

### Patch Changes

- Updated dependencies [a39786b]
  - @vueye-table/core@3.0.0-alpha.6
  - @vueye-table/vue@3.0.0-alpha.6
  - @vueye-table/headless@3.0.0-alpha.6
  - @vueye-table/styled@3.0.0-alpha.6

## 3.0.0-alpha.5

### Minor Changes

- 5598ba8: Add incremental append, keyed upsert and source removal, cancellable async streaming, load metadata and readonly array views. Protect local edits and pending validation from source conflicts, retain incoming data through undo/redo, and forward ingestion operations through useDataTable.

### Patch Changes

- Updated dependencies [5598ba8]
  - @vueye-table/core@3.0.0-alpha.5
  - @vueye-table/vue@3.0.0-alpha.5
  - @vueye-table/headless@3.0.0-alpha.5
  - @vueye-table/styled@3.0.0-alpha.5

## 3.0.0-alpha.4

### Minor Changes

- 7f2183e: Add cell and row validation, held or optimistic async batches, enforced editor constraints, undoable tree-aware row operations, and pending changes with save/revert baselines. Expose immutable row issue/dirty metadata and forward the new operations through useDataTable.

### Patch Changes

- Updated dependencies [7f2183e]
  - @vueye-table/core@3.0.0-alpha.4
  - @vueye-table/vue@3.0.0-alpha.4
  - @vueye-table/headless@3.0.0-alpha.4
  - @vueye-table/styled@3.0.0-alpha.4

## 3.0.0-alpha.3

### Minor Changes

- b84f815: Add nested and adjacency trees with sibling sorting, hierarchical filtering, root or row pagination, cascading selection, immutable child edits, visible-tree exports, and cancellable lazy children. Preserve injected native signal types through the Vue binding and reuse virtual row keys across branch toggles.

### Patch Changes

- Updated dependencies [b84f815]
  - @vueye-table/core@3.0.0-alpha.3
  - @vueye-table/vue@3.0.0-alpha.3
  - @vueye-table/headless@3.0.0-alpha.3
  - @vueye-table/styled@3.0.0-alpha.3

## 3.0.0-alpha.2

### Minor Changes

- b11b290: Add keyed row expansion state, atomic expansion operations, eligible/open row flags and a shared data/detail render-item model. Preserve pipeline memoization on unrelated state changes, report malformed expansion inputs, and forward expansion operations through the Vue binding.
- 8885afc: Add a framework-independent virtualizer for rows and columns, including keyed measurements,
  fixed-size arithmetic, variable-size cached offsets, overscan, scroll alignment, subscriptions,
  and recovery issues. Add `paginate: false` to present all processed rows while preserving the
  existing paginated default and finite stored pagination state.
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
- Updated dependencies [0c7186c]
  - @vueye-table/core@3.0.0-alpha.2
  - @vueye-table/vue@3.0.0-alpha.2
  - @vueye-table/headless@3.0.0-alpha.2
  - @vueye-table/styled@3.0.0-alpha.2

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
  - @vueye-table/vue@3.0.0-alpha.1
  - @vueye-table/headless@3.0.0-alpha.1
  - @vueye-table/styled@3.0.0-alpha.1
