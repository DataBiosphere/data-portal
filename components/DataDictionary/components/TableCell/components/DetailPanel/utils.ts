import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { LinkProps } from "@mui/material";
import { Row, Table } from "@tanstack/react-table";
import type { SyntheticEvent } from "react";
import { BIO_NETWORK_COUNT, FIELD_ROW_SELECTOR } from "./constants";

/**
 * Build annDataLocation string from the given row.
 * @param row - The row.
 * @returns The annDataLocation string.
 */
export function buildAnnDataLocation(row: Row<Attribute>): string {
  const value = row.getValue(COLUMN_IDENTIFIERS.ANN_DATA_LOCATION);

  if (Array.isArray(value)) {
    if (value.length === 0) return "None";
    return value.join(" or ");
  }

  throw new Error("Invalid annDataLocation value");
}

/**
 * Build bioNetwork string from the given row.
 * @param row - Row.
 * @returns The bioNetwork string.
 */
export function buildBioNetworks(row: Row<Attribute>): string {
  // Grab the bioNetwork value from the row.
  const value = row.getValue(COLUMN_IDENTIFIERS.BIO_NETWORK);

  // If the value is an array, and the number of unique values is equal to the length of the array, return "All".
  if (Array.isArray(value)) {
    if (value.length === BIO_NETWORK_COUNT) return "All";

    // Otherwise, return the value joined by ", ".
    return value.join(", ");
  }

  // Throw an error if the value is not an array.
  throw new Error("Invalid bioNetwork value");
}

/**
 * Build example string array from the given attribute.
 * Returns the attribute's examples list as is, else its example string split on ";".
 * @param attribute - Attribute.
 * @returns The example string array.
 */
export function buildExample(attribute: Attribute): string[] {
  if (attribute.examples) return attribute.examples;
  if (!attribute.example) return [];
  return attribute.example.split(";").map((value) => value.trim());
}

/**
 * Builds the link to the field with the given row id: the current page's origin and path, without its query, and the
 * row id as the hash, which opens the field's detail panel.
 * @param rowId - Row id.
 * @returns The field's URL.
 */
export function buildFieldUrl(rowId: string): string {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#${rowId}`;
}

/**
 * Builds the handler for a click outside the row's detail panel, which closes the panel unless the click is on a field
 * row: that row's own click opens or closes a panel.
 * @param row - Row.
 * @returns Handler that collapses the row.
 */
export function buildOnClickAway(
  row: Row<Attribute>
): (event: MouseEvent | TouchEvent) => void {
  return (event): void => {
    if (
      event.target instanceof Element &&
      event.target.closest(FIELD_ROW_SELECTOR)
    )
      return;
    row.toggleExpanded(false);
  };
}

/**
 * Builds the handler that closes the row's detail panel.
 * @param row - Row.
 * @returns Handler that collapses the row.
 */
export function buildOnClose(row: Row<Attribute>): () => void {
  return (): void => row.toggleExpanded(false);
}

/**
 * Build source LinkProps from the given row.
 * Replaces LinkProps with HCA LinkProps for source value "HCA".
 * @param row - Row.
 * @returns LinkProps.
 */
export function buildSource(row: Row<Attribute>): LinkProps {
  const value = row.getValue(COLUMN_IDENTIFIERS.SOURCE);
  if (value === "HCA") return { children: "HCA", href: "" };
  return row.original.source;
}

/**
 * Checks if the annDataLocation column is configured in the table.
 * @param table - Table.
 * @returns True if the annDataLocation column is configured, false otherwise.
 */
export function shouldShowAnnDataLocationColumn(
  table: Table<Attribute>
): boolean {
  // AnnDataLocation column is configured.
  const isConfigured = table
    .getAllColumns()
    .some((col) => col.id === COLUMN_IDENTIFIERS.ANN_DATA_LOCATION);

  return isConfigured;
}

/**
 * Stops a click from reaching the row: React events bubble through portals, so a click in the detail panel would
 * otherwise toggle the row it belongs to.
 * @param event - Event.
 */
export function stopPropagation(event: SyntheticEvent): void {
  event.stopPropagation();
}
