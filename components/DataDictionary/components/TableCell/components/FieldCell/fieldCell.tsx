import { LocationNames } from "@/components/DataDictionary/components/LocationNames/locationNames";
import { DetailPanel } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/detailPanel";
import { getPartialCellContext } from "@/components/DataDictionary/components/TableCell/utils";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { RankedCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/RankedCell/rankedCell";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { SVG_ICON_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/svgIcon";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Typography } from "@mui/material";
import { CellContext } from "@tanstack/react-table";
import { JSX } from "react";
import {
  StyledChevron,
  StyledDescription,
  StyledEnd,
  StyledField,
  StyledHeading,
} from "./fieldCell.styles";
import { buildRequiredChip, buildToggleOnClick } from "./utils";

export const FieldCell = ({
  row,
  table,
}: CellContext<Attribute, unknown>): JSX.Element => {
  return (
    <StyledField onClick={buildToggleOnClick(row)}>
      <StyledHeading>
        {/* TITLE */}
        <Typography component="div" variant={TYPOGRAPHY_PROPS.VARIANT.BODY_500}>
          <RankedCell
            {...getPartialCellContext(
              row.original.title,
              COLUMN_IDENTIFIERS.TITLE
            )}
            row={row}
            table={table}
          />
        </Typography>
        {/* NAME */}
        <LocationNames row={row} table={table} />
      </StyledHeading>
      {/* DESCRIPTION */}
      <StyledDescription
        {...getPartialCellContext(
          row.original.description,
          COLUMN_IDENTIFIERS.DESCRIPTION
        )}
        row={row}
        table={table}
      />
      {/* REQUIRED */}
      <StyledEnd>
        <StatusChip {...buildRequiredChip(row)} />
        <StyledChevron aria-hidden fontSize={SVG_ICON_PROPS.FONT_SIZE.SMALL} />
      </StyledEnd>
      {/* TODO: Remove once findable-ui renders the detail panel at the view level (https://github.com/DataBiosphere/findable-ui/issues/1441). */}
      <DetailPanel row={row} table={table} />
    </StyledField>
  );
};
