import { DetailCell } from "@/components/DataDictionary/components/TableCell/components/DetailCell/detailCell";
import { mergeAppTheme } from "@/theme/theme";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import type { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { ThemeProvider } from "@mui/material";
import type { CellContext } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";

// MarkdownCell loads ESM-only markdown packages that Jest can't require; the markdown it renders isn't under test.
jest.mock(
  "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell",
  () => ({ MarkdownCell: (): null => null })
);

const THEME = mergeAppTheme();

function renderDetailCell(example: string): void {
  const context = {
    row: {
      getIsExpanded: () => true,
      getValue: (columnId: string) =>
        columnId === COLUMN_IDENTIFIERS.SOURCE ? "HCA" : undefined,
      id: "donor_id",
      original: {
        description: "",
        example,
        name: "donor_id",
      },
    },
    table: { getAllColumns: () => [] },
  } as unknown as CellContext<Attribute, unknown>;
  render(
    <ThemeProvider theme={THEME}>
      <DetailCell {...context} />
    </ThemeProvider>
  );
}

describe("DetailCell", () => {
  it("lays the examples out in a row", () => {
    renderDetailCell("H_1; H_2");
    expect(screen.getByText("H_1").parentElement).toHaveStyle({
      flexDirection: "row",
    });
  });
});
