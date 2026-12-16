import { LocationNames } from "@/components/DataDictionary/components/LocationNames/locationNames";
import { RequirementChip } from "@/components/DataDictionary/components/RequirementChip/requirementChip";
import { CopyLinkButton } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/components/CopyLinkButton/copyLinkButton";
import { SECTION_TITLE_PROPS } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/constants";
import {
  StyledDescription,
  StyledFacts,
  StyledHeader,
  StyledMarkdownCell,
  StyledPaper,
  StyledSection,
  StyledStack,
} from "@/components/DataDictionary/components/TableCell/components/DetailPanel/detailPanel.styles";
import type { DetailPanelProps } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/types";
import {
  buildAnnDataLocation,
  buildBioNetworks,
  buildExample,
  buildOnClickAway,
  buildOnClose,
  buildSource,
  shouldShowAnnDataLocationColumn,
} from "@/components/DataDictionary/components/TableCell/components/DetailPanel/utils";
import { buildRange } from "@/components/DataDictionary/components/TableCell/components/FieldCell/utils";
import { getPartialCellContext } from "@/components/DataDictionary/components/TableCell/utils";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import { LinkCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/LinkCell/linkCell";
import { STACK_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/stack";
import { SVG_ICON_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/svgIcon";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { CloseRounded } from "@mui/icons-material";
import { ClickAwayListener, IconButton, Typography } from "@mui/material";
import { JSX } from "react";

/**
 * The panel's content. The closed Drawer does not render its children, so this renders only while the panel is open,
 * in the browser. A click outside the panel closes it, except on a field row, whose own click opens or closes a panel.
 * @param props - Detail panel props.
 * @param props.row - Row.
 * @param props.table - Table.
 * @returns The panel's content.
 */
export const DetailPanelContent = ({
  row,
  table,
}: DetailPanelProps): JSX.Element => {
  const { original } = row;
  const examples = buildExample(original);
  return (
    <ClickAwayListener
      // Decides by where the click landed, not by the React tree: the panel stops its clicks, so MUI's tree check
      // would count the first click outside after a click inside as inside.
      disableReactTree
      onClickAway={buildOnClickAway(row)}
      // Listens to clicks only: the panel stops clicks, not touches, so a tap inside it would count as outside. A tap
      // outside still closes the panel through the click the browser fires after it.
      touchEvent={false}
    >
      <div>
        <StyledHeader>
          <IconButton
            aria-label="Close"
            onClick={buildOnClose(row)}
            size="small"
          >
            <CloseRounded fontSize={SVG_ICON_PROPS.FONT_SIZE.SMALL} />
          </IconButton>
          <Typography
            component="h2"
            variant={TYPOGRAPHY_PROPS.VARIANT.HEADING_XSMALL}
          >
            {original.title}
          </Typography>
          <CopyLinkButton rowId={row.id} />
        </StyledHeader>
        {/* DESCRIPTION */}
        <StyledDescription>
          <StyledMarkdownCell
            {...getPartialCellContext(
              original.description,
              COLUMN_IDENTIFIERS.DESCRIPTION
            )}
            row={row}
            table={table}
          />
        </StyledDescription>
        {/* FACTS */}
        <StyledSection>
          <StyledFacts>
            <dt>Key</dt>
            <dd>
              <StyledStack direction={STACK_PROPS.DIRECTION.ROW}>
                <LocationNames row={row} table={table} />
              </StyledStack>
            </dd>
            <dt>Requirement</dt>
            <dd>
              <RequirementChip row={row} />
            </dd>
            <dt>Type</dt>
            <dd>{buildRange(original)}</dd>
            <dt>Source</dt>
            <dd>
              <LinkCell {...getPartialCellContext(buildSource(row))} />
            </dd>
            {original.annotations?.bioNetworks && (
              <>
                <dt>BioNetworks</dt>
                <dd>{buildBioNetworks(row)}</dd>
              </>
            )}
            {shouldShowAnnDataLocationColumn(table) && (
              <>
                <dt>AnnData location</dt>
                <dd>{buildAnnDataLocation(row)}</dd>
              </>
            )}
          </StyledFacts>
        </StyledSection>
        {original.values && (
          <StyledSection>
            <Typography {...SECTION_TITLE_PROPS}>Allowed values</Typography>
            <StyledMarkdownCell
              {...getPartialCellContext(
                original.values,
                COLUMN_IDENTIFIERS.VALUES
              )}
              row={row}
              table={table}
            />
          </StyledSection>
        )}
        {examples.length > 0 && (
          <StyledSection>
            <Typography {...SECTION_TITLE_PROPS}>Example</Typography>
            <StyledStack direction={STACK_PROPS.DIRECTION.ROW}>
              {examples.map((example, i) => (
                <StyledPaper key={i} elevation={0}>
                  {example}
                </StyledPaper>
              ))}
            </StyledStack>
          </StyledSection>
        )}
        {original.rationale && (
          <StyledSection>
            <Typography {...SECTION_TITLE_PROPS}>Rationale</Typography>
            <StyledMarkdownCell
              {...getPartialCellContext(
                original.rationale,
                COLUMN_IDENTIFIERS.RATIONALE
              )}
              row={row}
              table={table}
            />
          </StyledSection>
        )}
      </div>
    </ClickAwayListener>
  );
};
