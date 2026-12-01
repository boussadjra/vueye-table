import type { SortOrderEntry, TableColumn, TableMessages, TableRow } from "@vueye-table/core";
import type { AnyDataTableBinding } from "@vueye-table/vue";
import { inject, provide, type InjectionKey, type PropType, type ShallowRef } from "vue";

export const viewportRowsKey: InjectionKey<
  ShallowRef<{ readonly header: number; readonly top: number; readonly bottom: number }>
> = Symbol("vt-viewport-rows");

/** Leading native utility cells, independent of data-column coordinates. */
export const columnLayoutProps = {
  leadingColumns: { type: Number, default: 0 },
} as const;
const columnOffsetKey: InjectionKey<() => number> = Symbol("vt-leading-columns");
export function provideColumnOffset(offset: () => number): void {
  provide(columnOffsetKey, offset);
}
export function injectColumnOffset(): () => number {
  return inject(columnOffsetKey, () => 0);
}

/** The element a component renders. Every headless component accepts `as`. */
export const asProp = (tag: string) =>
  ({
    type: String,
    default: tag,
  }) as const;

/** Columns of any row type; callbacks on a column make `TableColumn<unknown>` too narrow. */
export type AnyTableColumn = TableColumn<any>;

export const columnProp = {
  type: Object as PropType<AnyTableColumn>,
  required: true,
} as const;

export const rowProp = {
  type: Object as PropType<TableRow<unknown>>,
  required: true,
} as const;

/** `data-*` attributes take strings; `undefined` leaves the attribute off. */
export function flag(value: boolean): "" | undefined {
  return value ? "" : undefined;
}

/**
 * The direction an element is laid out in, read from the nearest `dir` attribute, so keyboard
 * arrows can follow what the reader sees. Without one, left to right.
 */
export function directionOf(element: Element | null | undefined): "ltr" | "rtl" {
  return element?.closest("[dir]")?.getAttribute("dir")?.toLowerCase() === "rtl" ? "rtl" : "ltr";
}

export function sortDescription(
  table: AnyDataTableBinding,
  format: Required<TableMessages>["sortOrder"],
): string | undefined {
  const order = table.state.sorting.flatMap<SortOrderEntry>(({ column, direction }) => {
    const header = table.allColumns.find(({ id }) => id === column)?.header;
    return header === undefined
      ? []
      : [{ header, direction: direction === "asc" ? "ascending" : "descending" }];
  });
  return order.length ? format(order) : undefined;
}
