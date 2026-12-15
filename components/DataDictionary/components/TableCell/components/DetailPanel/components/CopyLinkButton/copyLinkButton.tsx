import { SVG_ICON_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/svgIcon";
import { LinkRounded } from "@mui/icons-material";
import { IconButton, Tooltip } from "@mui/material";
import { JSX } from "react";
import { COPY_LINK_LABEL } from "./constants";
import { useCopyLink } from "./hooks/UseCopyLink/hook";
import type { CopyLinkButtonProps } from "./types";

/**
 * Copies the field's URL to the clipboard, as findable-ui's CopyToClipboard does, with a link icon, and puts the
 * field's id in the URL's hash.
 * @param props - Props.
 * @param props.rowId - Row id.
 * @returns The copy link button.
 */
// TODO: Use findable-ui's CopyToClipboard if it gains a link icon option.
export const CopyLinkButton = ({ rowId }: CopyLinkButtonProps): JSX.Element => {
  const { copied, onCopy } = useCopyLink(rowId);
  return (
    <Tooltip
      arrow
      disableHoverListener
      open={copied}
      placement="top"
      title="Link Copied"
    >
      <IconButton aria-label={COPY_LINK_LABEL} onClick={onCopy} size="small">
        <LinkRounded fontSize={SVG_ICON_PROPS.FONT_SIZE.SMALL} />
      </IconButton>
    </Tooltip>
  );
};
