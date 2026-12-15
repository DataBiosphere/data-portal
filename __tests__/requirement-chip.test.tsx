import { RequirementChip } from "@/components/DataDictionary/components/RequirementChip/requirementChip";
import { BIO_NETWORK_COUNT } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/constants";
import { mergeAppTheme } from "@/theme/theme";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import type { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { REQUIREMENT_LABEL } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { ThemeProvider } from "@mui/material";
import type { Row } from "@tanstack/react-table";
import { fireEvent, render, screen, within } from "@testing-library/react";

const THEME = mergeAppTheme();
const TITLE = `Required for 2 of ${BIO_NETWORK_COUNT} BioNetworks`;

function makeRow(): Row<Attribute> {
  return {
    getValue: (columnId: string) =>
      columnId === COLUMN_IDENTIFIERS.REQUIRED
        ? REQUIREMENT_LABEL.REQUIRED
        : undefined,
    original: { annotations: { bioNetworks: ["Adipose", "Gut"] } },
  } as unknown as Row<Attribute>;
}

function renderRequirementChip(): void {
  render(
    <ThemeProvider theme={THEME}>
      <RequirementChip row={makeRow()} />
    </ThemeProvider>
  );
}

describe("RequirementChip", () => {
  it("names the BioNetworks a partly required field applies to, and shows them in a tooltip on hover", async () => {
    renderRequirementChip();
    const label = screen.getByText("Required (2)");
    const chip = label.closest(".MuiChip-root");
    expect(chip).toHaveStyle({
      backgroundColor: PALETTE.ALERT_LIGHT,
      boxShadow: `0 0 0 2px ${PALETTE.COMMON_WHITE}`,
    });
    expect(chip).toHaveTextContent(`Required (2): ${TITLE}: Adipose, Gut`);
    fireEvent.mouseOver(label);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(TITLE);
  });

  it("shows the tooltip's BioNetworks in smoke dark", async () => {
    renderRequirementChip();
    fireEvent.mouseOver(screen.getByText("Required (2)"));
    const tooltip = await screen.findByRole("tooltip");
    expect(within(tooltip).getByText("Adipose, Gut")).toHaveStyle({
      color: PALETTE.SMOKE_DARK,
    });
  });
});
