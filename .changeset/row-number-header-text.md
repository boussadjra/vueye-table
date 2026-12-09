---
"@vueye-table/core": patch
"@vueye-table/styled": patch
"vueye-table": patch
---

Fix: the grid's leading header cell (`th.vt-row-number`) now holds its name (the locale's
`rowNumber`, `rowActions` or `details`) as visually hidden text instead of an `aria-label`, so
axe no longer reports `empty-table-header`. `VueyeTable`'s details header (`th.vt-expansion-cell`)
gets the same treatment, and its single-selection header (`th.vt-selection-cell` with
`selectable: "single"`), which was empty, now reads the new optional `selection` message
("Selection"). `style.css` adds a `vt-sr-only` class for visually hidden text.
