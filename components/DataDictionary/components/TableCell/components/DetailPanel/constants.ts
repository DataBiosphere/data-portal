import { TYPOGRAPHY_PROPS as MUI_TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { TypographyProps } from "@mui/material";

export const BIO_NETWORK_COUNT = 18;

/**
 * Class name on the detail panel, so the data dictionary view can make room for the panel while it is open.
 */
export const DETAIL_PANEL_CLASS_NAME = "data-dictionary-detail-panel";

/**
 * Width, in pixels, of the detail panel from the "md" breakpoint up.
 */
export const DETAIL_PANEL_WIDTH = 360;

/**
 * Gap, in pixels, between the list and an open detail panel.
 */
export const DETAIL_PANEL_GAP = 24;

/**
 * Matches a row of the dictionary's table, whose click opens or closes a field's detail panel.
 */
export const FIELD_ROW_SELECTOR = ".MuiTableBody-root .MuiTableRow-root";

export const SECTION_TITLE_PROPS: TypographyProps = {
  component: "h3",
  variant: MUI_TYPOGRAPHY_PROPS.VARIANT.BODY_LARGE_500,
};
