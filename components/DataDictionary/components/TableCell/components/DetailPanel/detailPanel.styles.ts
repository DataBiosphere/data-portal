import { HEADER_HEIGHT_VAR } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/common/constants";
import { MarkdownCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell";
import { FONT } from "@databiosphere/findable-ui/lib/styles/common/constants/font";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { SHADOWS } from "@databiosphere/findable-ui/lib/styles/common/constants/shadows";
import { bpUpMd } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";
import { Drawer, Paper, Stack } from "@mui/material";
import { DETAIL_PANEL_WIDTH } from "./constants";

/**
 * Below "md" the panel fills the screen, header included. From "md" up it pins below the header, and the modal root
 * lets clicks through to the list beside it.
 */
export const StyledDrawer = styled(Drawer)`
  pointer-events: none;

  .MuiDrawer-paper {
    overflow-y: auto;
    overscroll-behavior-x: none; /* A sideways swipe in the panel doesn't bounce or reach the page. */
    pointer-events: auto;
    width: 100%;
  }

  ${bpUpMd} {
    /* Stops the page's scroll bounce while the panel is open: the bounce moves the sticky header but not the panel. */
    html:has(&) {
      overscroll-behavior-y: none;
    }

    .MuiDrawer-paper {
      border-left: 1px solid ${PALETTE.SMOKE_MAIN};
      box-shadow: ${SHADOWS["02"]};
      height: calc(100% - ${HEADER_HEIGHT_VAR});
      top: ${HEADER_HEIGHT_VAR};
      width: ${DETAIL_PANEL_WIDTH}px;
    }
  }
`;

export const StyledDescription = styled.section`
  padding: 20px 24px 8px;

  /* Doubled to outrank the Markdown cell's own paragraph font. */
  && p {
    font: ${FONT.BODY_400};
  }
`;

export const StyledFacts = styled.dl`
  align-items: center;
  display: grid;
  font: ${FONT.BODY_400};
  grid-template-columns: 120px 1fr;
  margin: 0;
  row-gap: 20px;

  dt {
    color: ${PALETTE.INK_LIGHT};
  }

  dd {
    margin: 0;
    min-width: 0;
  }

  a {
    font: inherit;
  }
`;

/**
 * Stays at the top of the panel while its content scrolls, so the close and copy buttons stay in reach.
 */
export const StyledHeader = styled.div`
  align-items: flex-start;
  background-color: ${PALETTE.COMMON_WHITE};
  border-bottom: 1px solid ${PALETTE.SMOKE_MAIN};
  display: grid;
  flex: none;
  gap: 8px;
  grid-template-columns: auto 1fr auto;
  padding: 14px 18px 14px 12px;
  position: sticky;
  top: 0;
  z-index: 1;

  .MuiIconButton-root {
    color: ${PALETTE.INK_LIGHT};
    padding: 4px;
  }

  /* Centres the title's first line on the 28px buttons. */
  h2 {
    padding-top: 1px;
  }
`;

export const StyledMarkdownCell = styled(MarkdownCell)`
  min-width: 0;

  /* A long URL is cut to the panel's width, with an ellipsis. */
  a {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: bottom;
    white-space: nowrap;
  }

  /* A table keeps lines between its rows only, and scrolls sideways when it is wider than the panel. */
  table {
    border-collapse: collapse;
    display: block;
    overflow-x: auto;
    overscroll-behavior-x: none;
    scrollbar-color: ${PALETTE.SMOKE_DARK} transparent;
    scrollbar-width: thin;

    td,
    th {
      border-bottom: 1px solid ${PALETTE.SMOKE_MAIN};
      color: ${PALETTE.INK_MAIN};
      min-width: 120px; /* Narrow columns stay readable; past that, the table scrolls. */
      padding: 12px 8px 12px 16px;
      text-align: left;
      vertical-align: top;

      &:first-of-type {
        padding-left: 0;
      }
    }

    td {
      font: ${FONT.BODY_SMALL_400_2_LINES};
    }

    td:first-of-type,
    th {
      font: ${FONT.BODY_SMALL_500};
    }

    > :last-child > tr:last-child > * {
      border-bottom: none;
    }
  }

  ul {
    margin-bottom: 8px;

    ul {
      margin-bottom: 0;
    }
  }
` as typeof MarkdownCell;

export const StyledPaper = styled(Paper)`
  background-color: ${PALETTE.SMOKE_LIGHT};
  box-shadow: 0 0 0 1px ${PALETTE.SMOKE_MAIN};
  font: ${FONT.BODY_400};
  font-family: "Roboto Mono", monospace;
  /* Breaks a long unspaced example, such as a URL, inside its box rather than past the panel's edge. */
  overflow-wrap: anywhere;
  padding: 8px 12px;
`;

export const StyledSection = styled.section`
  border-bottom: 1px solid ${PALETTE.SMOKE_MAIN};
  display: grid;
  gap: 16px;
  padding: 24px;

  &:last-of-type {
    border-bottom: none;
  }
`;

export const StyledStack = styled(Stack)`
  flex-wrap: wrap;
  gap: 8px;
`;
