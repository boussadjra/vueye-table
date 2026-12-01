# 0030 — Browser support and accessible table presentation

## Decision

The v3 component source targets Baseline 2024. Scoped `color-scheme` and `light-dark()` share one
palette for automatic, forced light, and forced dark themes. Inherit mode uses the host's tokens
and scheme. Host theme overrides retain priority.

Accessible row counts and positions include expanded detail rows, matching the existing
presentation order for grouped and pinned layouts. A page with structural rows reports the
presentation positions on that page. Grid editing, selection, and clipboard use data positions.

The primary sort header exposes `aria-sort`. Table and grid descriptions list the complete sort
order, while sort buttons keep the column name and describe the next action separately. The new
`sortOrder`, `columnWidth`, and `tableViewport` messages are optional for callers. The locale
provider supplies defaults. The column-width field and the separator use the same resize operation.
