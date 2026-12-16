import { BIO_NETWORK_COUNT } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/constants";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import type {
  Attribute,
  RequirementLabel,
} from "@/viewModelBuilders/dataDictionaryMapper/types";
import { REQUIREMENT_LABEL } from "@/viewModelBuilders/dataDictionaryMapper/types";
import type { TitleProps } from "@databiosphere/findable-ui/lib/components/DataDictionary/components/Tooltip/components/Title/types";
import { handleToggleExpanded } from "@databiosphere/findable-ui/lib/components/Table/components/TableFeatures/RowExpanding/utils";
import type { StatusChipProps } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/types";
import type { Row } from "@tanstack/react-table";
import type { MouseEvent } from "react";
import { REQUIREMENT_LABEL_COLOR } from "./constants";

/**
 * Builds string array from the given attribute, for locationName.
 * @param row - Row.
 * @returns The location name string array.
 */
export function buildLocationName(row: Row<Attribute>): string[] {
  return row.original.locationName.split(";").map((value) => value.trim());
}

/**
 * Builds string from the given attribute, for range and multivalued.
 * @param attribute - The attribute.
 * @returns The range string.
 */
export function buildRange(attribute: Attribute): string {
  const { multivalued, range } = attribute;
  if (!multivalued) return range;
  return `${range} (multivalued)`;
}

/**
 * Builds the requirement status chip props and, for required fields that apply to only some bioNetworks, its tooltip.
 * Required chips are labelled "Required (All)" or "Required (N)", the number of bioNetworks.
 * @param row - Row.
 * @returns The chip props, and the tooltip title and description when the chip has a tooltip.
 */
export function buildRequired(row: Row<Attribute>): {
  chip: StatusChipProps;
  tooltip?: TitleProps;
} {
  const level = row.getValue<RequirementLabel>(COLUMN_IDENTIFIERS.REQUIRED);
  const chip: StatusChipProps = {
    color: REQUIREMENT_LABEL_COLOR[level],
    label: level,
  };
  if (level !== REQUIREMENT_LABEL.REQUIRED) return { chip };
  const bioNetworks = row.original.annotations?.bioNetworks;
  if (!Array.isArray(bioNetworks) || bioNetworks.length === BIO_NETWORK_COUNT)
    return { chip: { ...chip, label: `${level} (All)` } };
  const title = `Required for ${bioNetworks.length} of ${BIO_NETWORK_COUNT} BioNetworks`;
  const description = bioNetworks.join(", ");
  return {
    chip: {
      ...chip,
      label: `${level} (${bioNetworks.length})`,
      tabIndex: 0,
    },
    tooltip: { description, title },
  };
}

/**
 * Builds the row's requirement status chip: its colour and label, without the tooltip or focus that the detail panel's
 * chip has.
 * @param row - Row.
 * @returns The chip props.
 */
export function buildRequiredChip(row: Row<Attribute>): StatusChipProps {
  const { color, label } = buildRequired(row).chip;
  return { color, label };
}

/**
 * Builds the field cell's click handler, which opens or closes the row's detail panel as findable-ui's row click does.
 * It stops the click there, because below the "sm" breakpoint findable-ui's stacked rows have no click handler, and
 * from "sm" up the row's own click handler would toggle the row a second time.
 * @param row - Row.
 * @returns Click handler.
 */
export function buildToggleOnClick(
  row: Row<Attribute>
): (event: MouseEvent) => void {
  return (event: MouseEvent): void => {
    event.stopPropagation();
    handleToggleExpanded(row);
  };
}
