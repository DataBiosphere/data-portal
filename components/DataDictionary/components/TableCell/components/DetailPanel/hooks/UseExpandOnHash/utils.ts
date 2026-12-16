import { getHash } from "@/utils/urlHash";
import type { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import type { Row, Table } from "@tanstack/react-table";
import Router from "next/router";
import { SCROLL_SETTLE_MS } from "./constants";

/**
 * Expands the row when the URL's hash matches its id.
 * Never collapses the row, so the panel's close button still collapses it.
 * @param table - Table.
 * @param rowId - Row id.
 * @param url - URL, absolute or relative to the current URL; defaults to the current URL.
 */
function expandRowIfHashMatches(
  table: Table<Attribute>,
  rowId: string,
  url = window.location.href
): void {
  if (getHash(url) !== rowId) return;
  table.getRow(rowId).toggleExpanded(true);
}

/**
 * Scrolls the element into view now, and again each time it resizes in the next SCROLL_SETTLE_MS.
 * Below the "sm" breakpoint, findable-ui's row is still animating open after the panel has slid in, so a single scroll
 * stops short. Stops once the URL hash no longer matches the element's id, so it never overrides a later
 * navigation.
 * @param element - Element.
 */
function scrollIntoViewUntilSettled(element: HTMLElement): void {
  element.scrollIntoView();
  const observer = new ResizeObserver(() => {
    if (getHash() !== element.id) return observer.disconnect();
    element.scrollIntoView();
  });
  observer.observe(element);
  setTimeout(() => observer.disconnect(), SCROLL_SETTLE_MS);
}

/**
 * Scrolls the row into view once it has expanded, when the URL hash matches its id.
 * The browser's jump to the hash runs while the row is still collapsed, and stops short when the page is too short to
 * scroll the row to the top, e.g. for a row near the end of the page.
 * @param row - Row.
 */
export function scrollToRowIfHashMatches(row: Row<Attribute>): void {
  if (getHash() !== row.id) return;
  const element = document.getElementById(row.id);
  if (element) scrollIntoViewUntilSettled(element);
}

/**
 * Expands the row on mount if the URL hash matches its id, and again on every in-page link to it.
 * The expand on mount is queued as a microtask, so it runs after findable-ui's CollapsableRows (below the "sm"
 * breakpoint) collapses every row on mount, in its parent effect.
 * It listens to Next.js's `hashChangeComplete` router event, which fires after the URL changes: expanding on
 * `hashChangeStart`, before the change, would collapse the row the old hash names while the URL still names it, so the
 * table would remove that hash from the history entry Back returns to.
 * @param table - Table.
 * @param rowId - Row id.
 * @returns Function that removes the listener.
 */
export function subscribeToHashExpansion(
  table: Table<Attribute>,
  rowId: string
): () => void {
  queueMicrotask(() => expandRowIfHashMatches(table, rowId));
  const onHashChangeComplete = (url: string): void =>
    expandRowIfHashMatches(table, rowId, url);
  Router.events.on("hashChangeComplete", onHashChangeComplete);
  return (): void =>
    Router.events.off("hashChangeComplete", onHashChangeComplete);
}
