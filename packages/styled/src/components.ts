import { columnLabel, type SortInfo, type TableColumn, type TableRow } from "@vueye-table/core";
import {
  DataGridBody,
  DataGridRoot,
  DataTableBody,
  DataTableGroupRow,
  groupingProps,
  type GroupSlots,
  DataTableColumnVisibility,
  DataTableHeader,
  DataTableHeaderCell,
  DataTableLeadingCell,
  DataTableHeaderRow,
  DataTablePageSize,
  DataTablePagination,
  DataTableRoot,
  DataTableSearch,
  DataTableSortButton,
  DataTableStatus,
  DataTableLoadMore,
  DataTableViewport,
  DataTableVirtualColumns,
  injectVirtualRenderer,
  virtualProps,
  type GridCellSlotProps,
  type AnyRowAttrs,
  DataTableExpandToggle,
  DataTableDetailRow,
  DataTableTreeCell,
  DataTableRow,
  DataTableCell,
  hierarchyProps,
  resolveTreeColumn,
  type DetailSlotProps,
  expandToggleProps,
  treeCellProps,
  DataCellEditor,
  cellEditorProps,
  DataTableRowActions,
  type CellEditorSlotProps,
} from "@vueye-table/headless";
import {
  injectDataTable,
  useTableLocale,
  type AnyDataTableBinding,
  type DataTableBinding,
} from "@vueye-table/vue";
import {
  defineComponent,
  h,
  type PropType,
  type SlotsType,
  type VNode,
  type VNodeChild,
} from "vue";

import { icon } from "./icons";
import { withClass } from "./with-class";

export type Density = "compact" | "comfortable" | "spacious";

function forwardedGroups(slots: GroupSlots): GroupSlots {
  const result: GroupSlots = {};
  if (slots.group) result.group = slots.group;
  for (const name of Object.keys(slots))
    if (name.startsWith("aggregate.")) {
      const key = name as `aggregate.${string}`;
      const slot = slots[key];
      if (slot) result[key] = slot;
    }
  return result;
}

/** Visual options shared by the styled table and grid. */
const surfaceProps = {
  ...virtualProps,
  ...groupingProps,
  resizableColumns: { type: Boolean, default: false },
  ...hierarchyProps,
  density: { type: String as PropType<Density>, default: "comfortable" },
  striped: { type: Boolean, default: false },
  bordered: { type: Boolean, default: false },
  hover: { type: Boolean, default: true },
  stickyHeader: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  /**
   * Force a theme; by default the table follows `prefers-color-scheme`. `"inherit"` declares no
   * palette, so the host's `--vt-*` tokens apply.
   */
  theme: { type: String as PropType<"light" | "dark" | "inherit" | undefined>, default: undefined },
} as const;

function surfaceAttrs(props: {
  readonly density: Density;
  readonly striped: boolean;
  readonly bordered: boolean;
  readonly hover: boolean;
  readonly stickyHeader: boolean;
  readonly loading: boolean;
  readonly theme: "light" | "dark" | "inherit" | undefined;
  readonly virtual: boolean | object;
}) {
  return {
    class: "vt-surface",
    "data-density": props.density,
    "data-striped": props.striped ? "" : undefined,
    "data-bordered": props.bordered ? "" : undefined,
    "data-hover": props.hover ? "" : undefined,
    "data-sticky-header": props.stickyHeader || props.virtual ? "" : undefined,
    "data-virtual": props.virtual ? "" : undefined,
    "data-loading": props.loading ? "" : undefined,
    "data-vt-theme": props.theme,
    "aria-busy": props.loading ? "true" : undefined,
  };
}

function scroller(
  props: {
    readonly virtual: boolean | object;
    readonly height: string | undefined;
    readonly rowHeight: number;
    readonly stickyHeader: boolean;
  },
  children: VNode[],
): VNode {
  return h(
    DataTableViewport,
    {
      class: "vt-scroll",
      virtual: !!props.virtual,
      stickyHeader: props.stickyHeader || !!props.virtual,
      height: props.height ?? "24rem",
      style: props.virtual ? { "--vt-row-height": `${props.rowHeight}px` } : undefined,
    },
    { default: () => children },
  );
}

/** An arrow showing a column's sort direction and, in a multi-column sort, its priority. */
export const VtSortIndicator = defineComponent({
  name: "VtSortIndicator",
  props: { sort: { type: Object as PropType<SortInfo | undefined>, default: undefined } },
  setup(props) {
    const table = injectDataTable("<VtSortIndicator>");
    return () =>
      h(
        "span",
        {
          class: "vt-sort-indicator",
          "aria-hidden": "true",
          "data-active": props.sort ? "" : undefined,
        },
        [
          icon(!props.sort ? "sortNone" : props.sort.direction === "asc" ? "sortAsc" : "sortDesc"),
          props.sort && table.state.sorting.length > 1
            ? h("span", { class: "vt-sort-priority" }, String(props.sort.priority + 1))
            : null,
        ],
      );
  },
});

/** A header row of styled header cells with sort indicators. */
export const VtHeader = defineComponent({
  name: "VtHeader",
  slots: Object as SlotsType<
    {
      [key: `header.${string}`]: (props: {
        column: TableColumn<unknown>;
        sort: SortInfo | undefined;
        toggleSort: (multi?: boolean) => void;
      }) => VNode[];
    } & {
      before?: () => VNode[];
      after?: () => VNode[];
      /**
       * The content of every header cell, inside the sort button of a sortable column, so a custom
       * header keeps click-to-sort and its indicator.
       */
      header?: (props: {
        column: TableColumn<unknown>;
        sort: SortInfo | undefined;
        toggleSort: (multi?: boolean) => void;
      }) => VNodeChild;
    }
  >,
  setup(_props, { slots }) {
    const table = injectDataTable("<VtHeader>");
    const content = (column: TableColumn<unknown>, sort: SortInfo | undefined): VNodeChild =>
      slots.header?.({
        column,
        sort,
        toggleSort: (multi = false) => table.toggleSort(column.id, { multi }),
      }) ?? column.header;
    const virtual = injectVirtualRenderer();
    const headerCell = (column: TableColumn<unknown>) =>
      h(
        DataTableHeaderCell,
        { key: column.id, column },
        {
          default:
            slots[`header.${column.id}`] ??
            (() =>
              column.sortable
                ? h(
                    DataTableSortButton,
                    { column, class: "vt-sort-button" },
                    {
                      default: ({ sort }: { sort: SortInfo | undefined }) => [
                        content(column, sort),
                      ],
                      indicator: ({ sort }: { sort: SortInfo | undefined }) => [
                        h(VtSortIndicator, { sort }),
                      ],
                    },
                  )
                : [content(column, undefined)]),
        },
      );
    return () =>
      h(DataTableHeader, { class: "vt-head" }, () =>
        h(DataTableHeaderRow, () => [
          slots.before?.(),
          ...(virtual?.columns
            ? [
                h(DataTableVirtualColumns, null, {
                  default: ({ column }: { column: TableColumn<unknown> }) => [headerCell(column)],
                }),
              ]
            : table.columns.map(headerCell)),
          slots.after?.(),
        ]),
      );
  },
});

/**
 * The styled table surface: a scroll container, a loading bar, and the table. Without a default
 * slot it renders a styled header and body.
 */
export const VtTable = defineComponent({
  name: "VtTable",
  slots: Object as SlotsType<
    {
      default?: (props: { table: DataTableBinding<unknown> }) => VNode[];
      expanded?: (props: DetailSlotProps) => VNodeChild;
    } & GroupSlots
  >,
  props: {
    table: { type: Object as PropType<AnyDataTableBinding>, required: true },
    leadingColumns: { type: Number, default: 0 },
    leadingColumnWidths: {
      type: Array as PropType<readonly number[] | undefined>,
      default: undefined,
    },
    ...surfaceProps,
  },
  setup(props, { slots }) {
    return () =>
      h(
        "div",
        surfaceAttrs({
          ...props,
          loading:
            props.loading ||
            props.table.loadState === "loading" ||
            props.table.loadState === "streaming",
        }),
        [
          h("div", { class: "vt-progress", role: "presentation" }),
          scroller(props, [
            h(
              DataTableRoot,
              {
                table: props.table,
                class: "vt-table",
                leadingColumns: props.leadingColumns,
                leadingColumnWidths: props.leadingColumnWidths,
                resizableColumns: props.resizableColumns,
                aggregatePosition: props.aggregatePosition,
                virtual: props.virtual,
                virtualColumns: props.virtualColumns,
                rowHeight: props.rowHeight,
                overscan: props.overscan,
                treeColumn: props.treeColumn,
                keepAliveDetail: props.keepAliveDetail,
              },
              {
                default: () =>
                  slots.default?.({ table: props.table }) ?? [
                    h(VtHeader),
                    h(
                      VtBody,
                      { treeColumn: props.treeColumn },
                      { ...forwardedGroups(slots), detail: slots.expanded },
                    ),
                  ],
              },
            ),
          ]),
        ],
      );
  },
});

/** The styled body, with the empty state in a full-width row. */
export const VtBody = defineComponent({
  name: "VtBody",
  slots: Object as SlotsType<
    {
      default?: (props: { rows: readonly TableRow<unknown>[] }) => VNode[];
      empty?: () => VNode[];
      detail?: (props: DetailSlotProps) => VNodeChild;
      row?: (props: DetailSlotProps) => VNodeChild;
    } & GroupSlots
  >,
  props: {
    ...virtualProps,
    treeColumn: { type: String as PropType<string | undefined>, default: undefined },
  },
  setup(props, { slots }) {
    const table = injectDataTable("<VtBody>");
    const locale = useTableLocale();
    const virtual = injectVirtualRenderer();
    const cell = (row: TableRow<unknown>, column: TableColumn<unknown>): VNode =>
      h(
        DataTableCell,
        { key: column.id, row, column, tree: false },
        {
          default: () =>
            table.tree && column.id === resolveTreeColumn(table, props.treeColumn)
              ? h(VtTreeCell, { row }, () => row.getDisplay(column.id))
              : row.getDisplay(column.id),
          $stable: true,
        },
      );
    return () =>
      h(
        DataTableBody,
        { class: "vt-body", ...props },
        {
          ...slots,
          row:
            slots.row ??
            (({ row, rowIndex }: DetailSlotProps) =>
              h(
                DataTableRow,
                { key: row.key, row, rowIndex },
                {
                  default: () =>
                    virtual?.columns
                      ? h(
                          DataTableVirtualColumns,
                          { as: "td" },
                          {
                            default: ({ column }: { column: TableColumn<unknown> }) => [
                              cell(row, column),
                            ],
                          },
                        )
                      : table.columns.map((column) => cell(row, column)),
                  $stable: true,
                },
              )),
          empty:
            slots.empty ??
            (() =>
              h(VtEmpty, {
                text:
                  table.loadingMode && table.loadState === "loading"
                    ? locale().messages.loadingRows
                    : table.loadingMode && table.loadState === "error"
                      ? locale().messages.couldNotLoadRows
                      : locale().messages.noMatchingRows,
              })),
        },
      );
  },
});

/** The default empty state. */
export const VtEmpty = defineComponent({
  name: "VtEmpty",
  slots: Object as SlotsType<{ default?: () => VNode[] }>,
  props: { text: { type: String as PropType<string | undefined>, default: undefined } },
  setup(props, { slots }) {
    const locale = useTableLocale();
    return () =>
      h("div", { class: "vt-empty" }, [
        icon("empty", "vt-empty-icon"),
        slots.default?.() ?? props.text ?? locale().messages.noMatchingRows,
      ]);
  },
});

/** A search field with an icon. */
export const VtSearch = defineComponent({
  name: "VtSearch",
  inheritAttrs: false,
  setup(_props, { attrs }) {
    return () => h("label", { class: "vt-search" }, [icon("search"), h(DataTableSearch, attrs)]);
  },
});

/** "Rows per page" with a picker. */
export const VtPageSize = defineComponent({
  name: "VtPageSize",
  props: {
    options: { type: Array as PropType<readonly number[]>, default: () => [5, 10, 20, 50] },
    label: { type: String as PropType<string | undefined>, default: undefined },
  },
  setup(props) {
    const locale = useTableLocale();
    return () => {
      const label = props.label ?? locale().messages.rowsPerPage;
      return h("label", { class: "vt-page-size" }, [
        h("span", label),
        h(DataTablePageSize, { options: props.options, label }),
      ]);
    };
  },
});

/**
 * A menu of column checkboxes behind a "Columns" button. Escape closes it and returns focus to
 * the button, and so does moving focus out of it.
 */
export const VtColumnVisibility = defineComponent({
  name: "VtColumnVisibility",
  props: { label: { type: String as PropType<string | undefined>, default: undefined } },
  setup(props) {
    const locale = useTableLocale();
    const table = injectDataTable("<VtColumnVisibility>");
    const close = (menu: HTMLDetailsElement, refocus: boolean): void => {
      if (!menu.open) {
        return;
      }
      menu.open = false;
      if (refocus) {
        menu.querySelector("summary")?.focus();
      }
    };
    return () =>
      h(
        "details",
        {
          class: "vt-menu",
          onKeydown: (event: KeyboardEvent) => {
            if (event.key === "Escape") {
              event.preventDefault();
              close(event.currentTarget as HTMLDetailsElement, true);
            }
          },
          onFocusout: (event: FocusEvent) => {
            const menu = event.currentTarget as HTMLDetailsElement;
            const next = event.relatedTarget as Node | null;
            // Some browsers move no focus when a checkbox label is clicked; only a known
            // destination outside the menu closes it.
            if (next !== null && !menu.contains(next)) {
              close(menu, false);
            }
          },
        },
        [
          h("summary", { class: "vt-button" }, [
            icon("columns"),
            props.label ?? locale().messages.columns,
          ]),
          h(
            DataTableColumnVisibility,
            { as: "div", class: "vt-menu-panel" },
            {
              default: ({
                columns,
                toggle,
              }: {
                columns: readonly { column: TableColumn<unknown>; visible: boolean }[];
                toggle: (id: string) => void;
              }) =>
                columns.map(({ column, visible }) =>
                  h("div", { key: column.id, class: "vt-column-option" }, [
                    h("label", [
                      h("input", {
                        type: "checkbox",
                        checked: visible,
                        disabled: visible && table.columns.length === 1,
                        onChange: () => toggle(column.id),
                      }),
                      column.header,
                    ]),
                    column.pinnable
                      ? h(
                          "select",
                          {
                            class: "vt-pin-select",
                            "aria-label": locale().messages.columnPinPosition(column.header),
                            value: column.pinned ?? "",
                            onChange: (event: Event) => {
                              const value = (event.target as HTMLSelectElement).value;
                              table.pinColumn(
                                column.id,
                                value === "start" || value === "end" ? value : false,
                              );
                            },
                          },
                          [
                            h("option", { value: "" }, locale().messages.unpinColumn),
                            h("option", { value: "start" }, locale().messages.pinColumnStart),
                            h("option", { value: "end" }, locale().messages.pinColumnEnd),
                          ],
                        )
                      : null,
                  ]),
                ),
            },
          ),
        ],
      );
  },
});

export const VtPagination = withClass(DataTablePagination, "vt-pagination", "VtPagination");
export const VtStatus = withClass(DataTableStatus, "vt-status", "VtStatus");
export const VtLoadMore = withClass(DataTableLoadMore, "vt-button", "VtLoadMore");
export const VtDetailRow = withClass(DataTableDetailRow, "vt-detail-row", "VtDetailRow");
export const VtExpandToggle = defineComponent({
  name: "VtExpandToggle",
  props: expandToggleProps,
  slots: Object as SlotsType<{
    default?: (props: { row: TableRow<unknown>; expanded: boolean }) => VNodeChild;
  }>,
  setup(props, { slots }) {
    return () =>
      h(
        DataTableExpandToggle,
        { ...props, class: "vt-expand-toggle" },
        {
          default:
            slots.default ??
            (({ expanded }: { expanded: boolean }) => icon(expanded ? "collapse" : "expand")),
        },
      );
  },
});
export const VtTreeCell = defineComponent({
  name: "VtTreeCell",
  props: treeCellProps,
  slots: Object as SlotsType<{
    default?: () => VNodeChild;
    toggle?: (props: { row: TableRow<unknown> }) => VNodeChild;
  }>,
  setup(props, { slots }) {
    return () =>
      h(DataTableTreeCell, props, {
        ...slots,
        toggle: slots.toggle ?? (() => h(VtExpandToggle, { row: props.row })),
      });
  },
});

/** A horizontal bar for controls above or below a table. */
export const VtToolbar = defineComponent({
  name: "VtToolbar",
  slots: Object as SlotsType<{ default?: () => VNode[] }>,
  setup(_props, { slots }) {
    return () => h("div", { class: "vt-theme vt-toolbar", role: "toolbar" }, slots.default?.());
  },
});

type CellSlot = (props: GridCellSlotProps) => VNodeChild;
type EditorSlot = (props: CellEditorSlotProps) => VNodeChild;

export const VtCellEditor = defineComponent({
  name: "VtCellEditor",
  props: cellEditorProps,
  setup(props) {
    return () => h(DataCellEditor, { ...props, class: "vt-cell-editor" });
  },
});
export const VtRowActions = withClass(DataTableRowActions, "vt-row-actions", "VtRowActions");
export const VtGroupRow = withClass(DataTableGroupRow, "vt-group-row", "VtGroupRow");

const GridBody = defineComponent({
  name: "VtGridBody",
  props: {
    rowNumbers: { type: Boolean, default: true },
    treeColumn: { type: String as PropType<string | undefined>, default: undefined },
    detail: {
      type: Function as PropType<((props: DetailSlotProps) => VNodeChild) | undefined>,
      default: undefined,
    },
    /** Content slots per column id, as `cell.<id>` on `<VtGrid>`. */
    cells: {
      type: Object as PropType<Readonly<Record<string, CellSlot | undefined>>>,
      default: () => ({}),
    },
    editors: {
      type: Object as PropType<Readonly<Record<string, EditorSlot | undefined>>>,
      default: () => ({}),
    },
    rowActions: { type: Boolean, default: false },
    removable: { type: Boolean, default: false },
    rowAttrs: { type: Function as PropType<AnyRowAttrs | undefined>, default: undefined },
    groups: { type: Object as PropType<GroupSlots>, default: () => ({}) },
  },
  setup(props) {
    const table = injectDataTable("<VtGrid>");
    return () => {
      const cellSlots = props.cells;
      const details = !!props.detail && !table.tree;
      return h(
        DataGridBody,
        {
          class: "vt-body",
          treeCell: false,
          rowAttrs: props.rowAttrs,
          colspan: table.columns.length + (props.rowNumbers || details || props.rowActions ? 1 : 0),
        },
        {
          ...props.groups,
          detail: props.detail,
          rowHeader: ({ row, index }: { row: TableRow<unknown>; index: number }) =>
            props.rowNumbers || details || props.rowActions
              ? h(
                  DataTableLeadingCell,
                  { as: "th", class: "vt-row-number", scope: "row", "aria-colindex": 1 },
                  {
                    default: () => [
                      details ? h(VtExpandToggle, { row }) : null,
                      props.rowNumbers
                        ? String(
                            table.grouped || table.topRows.length || table.bottomRows.length
                              ? index + 1
                              : table.pageStart + index,
                          )
                        : null,
                      props.rowActions
                        ? h(VtRowActions, {
                            row,
                            editable: false,
                            removable: props.removable,
                          })
                        : null,
                    ],
                  },
                )
              : null,
          cell: (cellProps: GridCellSlotProps) => {
            const slot = cellSlots[cellProps.column.id];
            const content = () => (slot ? slot(cellProps) : cellProps.display);
            return table.tree && cellProps.column.id === resolveTreeColumn(table, props.treeColumn)
              ? h(VtTreeCell, { row: cellProps.row }, { default: content })
              : content();
          },
          editor: (editor: CellEditorSlotProps) =>
            props.editors[editor.column.id]?.(editor) ??
            h(VtCellEditor, { editor, spec: editor.spec, finish: editor.finish }),
        },
      );
    };
  },
});

/**
 * The styled spreadsheet grid, with optional row numbers and A, B, C column letters. A
 * `cell.<column id>` slot draws that column's cells while they are not being edited.
 */
export const VtGrid = defineComponent({
  name: "VtGrid",
  slots: Object as SlotsType<
    {
      [key: `cell.${string}`]: GridCellSlotProps;
      [key: `editor.${string}`]: CellEditorSlotProps;
    } & GroupSlots & {
        default?: (props: Record<string, unknown>) => VNode[];
        expanded?: (props: DetailSlotProps) => VNodeChild;
      }
  >,
  props: {
    table: { type: Object as PropType<AnyDataTableBinding>, required: true },
    label: { type: String as PropType<string | undefined>, default: undefined },
    rowNumbers: { type: Boolean, default: true },
    columnLetters: { type: Boolean, default: false },
    ...surfaceProps,
    rowActions: { type: Boolean, default: false },
    removable: { type: Boolean, default: false },
    /** A page's own class, style, `data-*` and `aria-*` attributes for each body row. */
    rowAttrs: { type: Function as PropType<AnyRowAttrs | undefined>, default: undefined },
  },
  emits: { save: (_result: unknown) => true, cancel: (_key: unknown) => true },
  setup(props, { slots, attrs, emit }) {
    const locale = useTableLocale();
    const details = (): boolean => !!slots.expanded && !props.table.tree;
    const cellSlots = (): Record<string, CellSlot> => {
      const found: Record<string, CellSlot> = {};
      for (const [name, slot] of Object.entries(slots)) {
        if (name.startsWith("cell.") && slot) {
          found[name.slice("cell.".length)] = slot as CellSlot;
        }
      }
      return found;
    };
    const editorSlots = (): Record<string, EditorSlot> => {
      const found: Record<string, EditorSlot> = {};
      for (const name of Object.keys(slots)) {
        if (name.startsWith("editor.")) {
          const slot = slots[name as `editor.${string}`];
          if (slot) found[name.slice(7)] = slot;
        }
      }
      return found;
    };
    const header = () =>
      h(VtHeader, null, {
        before: () =>
          props.rowNumbers || details() || props.rowActions
            ? h(
                DataTableLeadingCell,
                { as: "th", class: "vt-row-number", "aria-colindex": 1 },
                {
                  // Real text, not an aria-label: a column header needs content of its own.
                  default: () => [
                    h(
                      "span",
                      { class: "vt-sr-only" },
                      props.rowActions
                        ? locale().messages.rowActions
                        : details()
                          ? locale().messages.details
                          : locale().messages.rowNumber,
                    ),
                  ],
                },
              )
            : null,
        ...(props.columnLetters
          ? Object.fromEntries(
              props.table.columns.map((column, index) => [
                `header.${column.id}`,
                ({ sort }: { sort: SortInfo | undefined }) => {
                  const letter = columnLabel(index);
                  const content = [
                    h("span", { class: "vt-column-letter" }, letter),
                    " ",
                    column.header,
                  ];
                  if (!column.sortable) return content;
                  return h(
                    DataTableSortButton,
                    {
                      column,
                      class: "vt-sort-button",
                      "aria-label": `${letter} ${column.header}`,
                    },
                    {
                      default: () => content,
                      indicator: () => [h(VtSortIndicator, { sort })],
                    },
                  );
                },
              ]),
            )
          : {}),
      });
    return () =>
      h(
        "div",
        surfaceAttrs({
          ...props,
          loading:
            props.loading ||
            props.table.loadState === "loading" ||
            props.table.loadState === "streaming",
        }),
        [
          h("div", { class: "vt-progress", role: "presentation" }),
          scroller(props, [
            h(
              DataGridRoot,
              {
                table: props.table,
                label: props.label,
                leadingColumns: props.rowNumbers || details() || props.rowActions ? 1 : 0,
                resizableColumns: props.resizableColumns,
                aggregatePosition: props.aggregatePosition,
                "aria-describedby": attrs["aria-describedby"],
                class: "vt-table vt-grid",
                virtual: props.virtual,
                virtualColumns: props.virtualColumns,
                rowHeight: props.rowHeight,
                overscan: props.overscan,
                columnWidth: props.columnWidth,
                gutter: props.rowActions
                  ? 120
                  : props.rowNumbers
                    ? details()
                      ? 80
                      : 48
                    : details()
                      ? 48
                      : 0,
                onSave: (result: unknown) => emit("save", result),
                onCancel: (key: unknown) => emit("cancel", key),
                treeColumn: props.treeColumn,
                keepAliveDetail: props.keepAliveDetail,
              },
              {
                default: (slotProps: Record<string, unknown>) =>
                  slots.default?.(slotProps) ?? [
                    header(),
                    h(GridBody, {
                      rowNumbers: props.rowNumbers,
                      groups: forwardedGroups(slots),
                      cells: cellSlots(),
                      editors: editorSlots(),
                      rowActions: props.rowActions,
                      removable: props.removable,
                      treeColumn: props.treeColumn,
                      detail: slots.expanded,
                      rowAttrs: props.rowAttrs,
                    }),
                  ],
              },
            ),
          ]),
        ],
      );
  },
});
