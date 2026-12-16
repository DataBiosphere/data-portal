import {
  DETAIL_PANEL_CLASS_NAME,
  DETAIL_PANEL_GAP,
  DETAIL_PANEL_WIDTH,
} from "@/components/DataDictionary/components/TableCell/components/DetailPanel/constants";
import { FONT } from "@databiosphere/findable-ui/lib/styles/common/constants/font";
import { bpUpMd } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import { DataDictionaryView } from "@databiosphere/findable-ui/lib/views/DataDictionaryView/dataDictionaryView";
import styled from "@emotion/styled";
import { duration } from "@mui/material/styles";

export const StyledDataDictionaryView = styled(DataDictionaryView)`
  /* Narrows the list as fast as the Drawer slides in. */
  transition: margin-right ${duration.enteringScreen}ms ease;

  .MuiTableContainer-root {
    .MuiTable-root {
      /* findable-ui gives a grouped table with one visible column two grid tracks; each cell spans both. */
      /* TODO: Remove once findable-ui gives that table one track. */
      .MuiTableCell-root {
        grid-column: 1 / -1;
      }

      .MuiTableBody-root {
        font: ${FONT.BODY_400_2_LINES};
        .MuiTableCell-root {
          font: inherit;
          line-height: inherit;
        }
      }
    }
  }

  /* From "md" up, make room for an open detail panel, so the list narrows beside it. */
  /* TODO: Remove once findable-ui makes room for its view-level detail panel (https://github.com/DataBiosphere/findable-ui/issues/1441). */
  ${bpUpMd} {
    body:has(> .${DETAIL_PANEL_CLASS_NAME}) & {
      margin-right: ${DETAIL_PANEL_WIDTH + DETAIL_PANEL_GAP}px;
    }
  }
`;
