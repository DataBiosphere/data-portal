import { JSX } from "react";
import { DetailPanelContent } from "./components/DetailPanelContent/detailPanelContent";
import { DETAIL_PANEL_CLASS_NAME } from "./constants";
import { StyledDrawer } from "./detailPanel.styles";
import { useExpandOnHash } from "./hooks/UseExpandOnHash/hook";
import type { DetailPanelProps } from "./types";
import { buildOnClose, stopPropagation } from "./utils";

// TODO: Move to findable-ui's view-level detail panel once it exists (https://github.com/DataBiosphere/findable-ui/issues/1441). Then each row no longer renders
// its own Drawer, and the click stop, the click-away listener's `disableReactTree`, the content split and the list's
// margin rule in DataDictionaryView go.
export const DetailPanel = ({ row, table }: DetailPanelProps): JSX.Element => {
  const { onExpanded } = useExpandOnHash(row, table);
  return (
    <StyledDrawer
      anchor="right"
      className={DETAIL_PANEL_CLASS_NAME}
      disableEnforceFocus
      disableRestoreFocus
      disableScrollLock
      hideBackdrop
      onClick={stopPropagation}
      onClose={buildOnClose(row)}
      open={row.getIsExpanded()}
      slotProps={{ transition: { onEntered: onExpanded } }}
    >
      <DetailPanelContent row={row} table={table} />
    </StyledDrawer>
  );
};
