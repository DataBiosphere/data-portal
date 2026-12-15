import { COPIED_TOOLTIP_MS } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/components/CopyLinkButton/constants";
import { buildFieldUrl } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/utils";
import { replaceHash } from "@/utils/urlHash";
import copy from "copy-to-clipboard";

/**
 * Closes the "Link Copied" tooltip COPIED_TOOLTIP_MS after the last copy.
 * @param copiedAt - When the last copy happened, or null while the tooltip is closed.
 * @param setCopiedAt - Sets when the last copy happened.
 * @returns Function that cancels the close, or undefined while the tooltip is closed.
 */
export function closeTooltipAfterDelay(
  copiedAt: number | null,
  setCopiedAt: (copiedAt: number | null) => void
): (() => void) | undefined {
  if (copiedAt === null) return;
  const timeout = setTimeout(() => setCopiedAt(null), COPIED_TOOLTIP_MS);
  return (): void => clearTimeout(timeout);
}

/**
 * Copies the field's URL to the clipboard. When the copy succeeds, records when, and puts the field's id in the
 * address bar's hash, so the address bar matches the copied link.
 * @param rowId - Row id.
 * @param setCopiedAt - Sets when the last copy happened.
 */
export function copyLink(
  rowId: string,
  setCopiedAt: (copiedAt: number) => void
): void {
  if (!copy(buildFieldUrl(rowId))) return;
  setCopiedAt(Date.now());
  replaceHash(rowId);
}
