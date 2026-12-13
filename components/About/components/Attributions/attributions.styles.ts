import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const Grid = styled(Box)`
  align-items: center;
  display: grid;
  gap: 8px;
  grid-template-columns: auto 1fr;

  figure {
    margin: 0;

    img {
      border: none;
      margin: 0;
    }
  }
`;
