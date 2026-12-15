import { useCallback, useEffect, useState } from "react";
import type { UseCopyLink } from "./types";
import { closeTooltipAfterDelay, copyLink } from "./utils";

/**
 * Copies the field's URL to the clipboard and puts its id in the URL's hash, and reports whether the "Link Copied"
 * tooltip is open.
 * @param rowId - Row id.
 * @returns Whether the tooltip is open, and the copy handler.
 */
export const useCopyLink = (rowId: string): UseCopyLink => {
  // When the last successful copy happened, or null while the tooltip is closed.
  const [copiedAt, setCopiedAt] = useState<number | null>(null);

  useEffect(() => closeTooltipAfterDelay(copiedAt, setCopiedAt), [copiedAt]);

  const onCopy = useCallback(() => copyLink(rowId, setCopiedAt), [rowId]);

  return { copied: copiedAt !== null, onCopy };
};
