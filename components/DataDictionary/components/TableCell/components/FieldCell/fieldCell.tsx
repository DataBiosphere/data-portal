import { getPartialCellContext } from "@/components/DataDictionary/components/TableCell/utils";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { AnchorLink } from "@databiosphere/findable-ui/lib/components/common/AnchorLink/anchorLink";
import { CodeCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/CodeCell/codeCell";
import { MarkdownCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell";
import { RankedCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/RankedCell/rankedCell";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { STACK_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/stack";
import { SVG_ICON_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/svgIcon";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Tooltip, Typography } from "@mui/material";
import { CellContext } from "@tanstack/react-table";
import { JSX } from "react";
import slugify from "slugify";
import {
  StyledGrid,
  StyledKeyboardArrowRightRounded,
  StyledStack,
  StyledTypography,
  StyledVisuallyHidden,
} from "./fieldCell.styles";
import { buildLocationName, buildRange, buildRequired } from "./utils";

export const FieldCell = ({
  row,
  table,
}: CellContext<Attribute, unknown>): JSX.Element => {
  const isExpanded = row.getIsExpanded();
  const required = buildRequired(row);
  return (
    <StyledGrid>
      <StyledKeyboardArrowRightRounded
        aria-hidden
        fontSize={SVG_ICON_PROPS.FONT_SIZE.SMALL}
        isExpanded={isExpanded}
      />
      {/* TITLE */}
      <StyledTypography
        component="div"
        variant={TYPOGRAPHY_PROPS.VARIANT.BODY_500}
      >
        <RankedCell
          {...getPartialCellContext(
            row.original.title,
            COLUMN_IDENTIFIERS.TITLE
          )}
          row={row}
          table={table}
        >
          <AnchorLink
            anchorLink={slugify(row.original.name)}
            onClick={(e) => e.stopPropagation()}
          />
        </RankedCell>
      </StyledTypography>
      <StyledStack direction={STACK_PROPS.DIRECTION.ROW} spacing={2} useFlexGap>
        {/* NAME */}
        {buildLocationName(row).map((name) => (
          <CodeCell
            key={name}
            {...getPartialCellContext(
              <MarkdownCell
                {...getPartialCellContext(
                  name,
                  COLUMN_IDENTIFIERS.LOCATION_NAME
                )}
                row={row}
                table={table}
              />
            )}
          />
        ))}
        {/* REQUIRED */}
        {required.tooltip ? (
          <Tooltip
            arrow
            title={
              <>
                <Typography
                  component="div"
                  variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_500}
                >
                  {required.tooltip.title}
                </Typography>
                <Typography component="div" sx={{ color: PALETTE.SMOKE_DARK }}>
                  {required.tooltip.description}
                </Typography>
              </>
            }
          >
            <StatusChip
              {...required.chip}
              label={
                <>
                  {required.chip.label}
                  {/* Screen readers announce the scope even when the tooltip is not open. */}
                  <StyledVisuallyHidden>
                    {`: ${required.tooltip.title}: ${required.tooltip.description}`}
                  </StyledVisuallyHidden>
                </>
              }
            />
          </Tooltip>
        ) : (
          <StatusChip {...required.chip} />
        )}
      </StyledStack>
      {/* RANGE */}
      <StyledTypography>{buildRange(row.original)}</StyledTypography>
    </StyledGrid>
  );
};
