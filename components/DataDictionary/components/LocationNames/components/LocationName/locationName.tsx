import { getPartialCellContext } from "@/components/DataDictionary/components/TableCell/utils";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import { useTooltipTitle } from "@databiosphere/findable-ui/lib/components/Filter/components/FilterTag/hooks/UseTooltipTitle/hook";
import { CodeCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/CodeCell/codeCell";
import { MarkdownCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell";
import { Tooltip } from "@mui/material";
import { JSX } from "react";
import { StyledLocationName } from "./locationName.styles";
import type { LocationNameProps } from "./types";

export const LocationName = ({
  name,
  row,
  table,
}: LocationNameProps): JSX.Element => {
  const { ref, title } = useTooltipTitle(name);
  return (
    <Tooltip arrow describeChild disableInteractive title={title}>
      <StyledLocationName ref={ref}>
        <CodeCell
          {...getPartialCellContext(
            <MarkdownCell
              {...getPartialCellContext(name, COLUMN_IDENTIFIERS.LOCATION_NAME)}
              row={row}
              table={table}
            />
          )}
        />
      </StyledLocationName>
    </Tooltip>
  );
};
