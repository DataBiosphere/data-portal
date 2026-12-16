import { MarkdownCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { bpDownSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";
import { KeyboardArrowRightRounded } from "@mui/icons-material";

export const StyledChevron = styled(KeyboardArrowRightRounded)`
  color: ${PALETTE.INK_LIGHT};

  /* Hidden below "sm", where findable-ui's phone rows add their own expand button, which also opens the panel. */
  /* TODO: Show again once findable-ui's phone row button can open the panel with this chevron instead of its expand icon
     (https://github.com/DataBiosphere/findable-ui/issues/1442). */
  ${bpDownSm} {
    display: none;
  }
`;

export const StyledDescription = styled(MarkdownCell)`
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  color: ${PALETTE.INK_LIGHT};
  display: -webkit-box;
  grid-column: 1;
  min-width: 0;
  overflow: hidden;

  > * {
    margin: 0;
  }
` as typeof MarkdownCell;

export const StyledEnd = styled.div`
  align-items: center;
  align-self: center;
  display: flex;
  gap: 12px;
  grid-column: 2;
  grid-row: 1 / span 2;
`;

export const StyledField = styled.div`
  align-items: flex-start;
  display: grid;
  gap: 2px 16px;
  grid-template-columns: 1fr auto;
  padding: 4px 0;
  width: 100%;
`;

export const StyledHeading = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  grid-column: 1;
  min-width: 0;
`;
