import { getHash, replaceHash } from "@/utils/urlHash";
import { CORE_OPTIONS } from "@databiosphere/findable-ui/lib/components/DataDictionary/components/Table/options/core/constants";
import {
  type ExpandedState,
  functionalUpdate,
  type Row,
  type RowData,
  type Table,
  type TableFeature,
  type Updater,
} from "@tanstack/react-table";

/**
 * Replaces the table's `setExpanded` so that collapsing the row the URL hash names also removes the hash. Every way a
 * panel closes goes through `setExpanded`: its close button, Escape, a click outside, another row opening, and a
 * search or filter resetting the expanded rows. With the hash gone, the row cannot reopen from it when it mounts
 * again, e.g. when a search hides and then shows it. A hash that names no expanded row, such as an outline section's,
 * is kept.
 * @param table - Table.
 */
function createClearHashOnCollapse<TData extends RowData>(
  table: Table<TData>
): void {
  const setExpanded = table.setExpanded;
  table.setExpanded = (updater: Updater<ExpandedState>): void => {
    const hash = getHash();
    const { expanded } = table.getState();
    if (
      hash &&
      isRowExpanded(expanded, hash) &&
      !isRowExpanded(functionalUpdate(updater, expanded), hash)
    )
      replaceHash("");
    setExpanded(updater);
  };
}

/**
 * Replaces the row's `toggleExpanded` so that at most one row is expanded: expanding a row collapses every other row.
 * Collapsing a row that is not expanded leaves the expanded row as it is.
 * @param row - Row.
 * @param table - Table.
 */
function createSingleExpandedRow<TData extends RowData>(
  row: Row<TData>,
  table: Table<TData>
): void {
  row.toggleExpanded = (expanded?: boolean): void => {
    const isExpanded = row.getIsExpanded();
    if (expanded ?? !isExpanded) return table.setExpanded({ [row.id]: true });
    if (isExpanded) table.setExpanded({});
  };
}

/**
 * Returns true if the row is expanded in the given expanded state.
 * @param expanded - Expanded state.
 * @param rowId - Row id.
 * @returns True if the row is expanded.
 */
function isRowExpanded(expanded: ExpandedState, rowId: string): boolean {
  return expanded === true || Boolean(expanded[rowId]);
}

/**
 * Removes the URL hash when the row it names collapses, so a closed panel stays closed.
 */
const CLEAR_HASH_ON_COLLAPSE: TableFeature = {
  createTable: createClearHashOnCollapse,
};

/**
 * Keeps at most one row expanded, so one field's detail panel is open at a time.
 */
const SINGLE_EXPANDED_ROW: TableFeature = {
  createRow: createSingleExpandedRow,
};

/**
 * The data dictionary table's custom features: findable-ui's own, which its default table options set and which a
 * `_features` table option replaces, followed by the single expanded row and the hash clearing.
 */
export const DATA_DICTIONARY_FEATURES: TableFeature[] = [
  ...(CORE_OPTIONS._features as TableFeature[]),
  SINGLE_EXPANDED_ROW,
  CLEAR_HASH_ON_COLLAPSE,
];
