import styled from "@emotion/styled";

/**
 * Lets the key chip shrink to the space it has, so a long key ends in an ellipsis. The key's Markdown blocks are made
 * inline, so the chip's label holds the text itself: the label draws the ellipsis, and the tooltip hook sees it is cut
 * off.
 */
export const StyledLocationName = styled.span`
  display: flex;
  max-width: 100%;
  min-width: 0;

  .MuiChip-root {
    max-width: 100%;
  }

  /* Doubled to outrank the chip's own label styles, which let it wrap. */
  && .MuiChip-label {
    white-space: nowrap;

    * {
      display: inline;
    }
  }
`;
