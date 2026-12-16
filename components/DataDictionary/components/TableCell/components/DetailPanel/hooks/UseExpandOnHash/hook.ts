import type { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import type { Row, Table } from "@tanstack/react-table";
import { useCallback, useEffect } from "react";
import type { UseExpandOnHash } from "./types";
import { scrollToRowIfHashMatches, subscribeToHashExpansion } from "./utils";

/**
 * Expands the row when the URL hash matches its id: on mount, when the page opens at the row's anchor, and on every
 * in-page link to the row. The row is scrolled into view once it has expanded.
 * @param row - Row.
 * @param table - Table.
 * @returns Callback to invoke once the row has expanded, e.g. the panel Drawer's `onEntered`.
 */
export const useExpandOnHash = (
  row: Row<Attribute>,
  table: Table<Attribute>
): UseExpandOnHash => {
  // Subscribes by row id, not row object: filtering builds new row objects, and re-subscribing would expand the row
  // again on every search or filter change.
  const { id: rowId } = row;
  useEffect(() => subscribeToHashExpansion(table, rowId), [rowId, table]);

  const onExpanded = useCallback(
    (): void => scrollToRowIfHashMatches(row),
    [row]
  );

  return { onExpanded };
};
