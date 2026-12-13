import { BIO_NETWORK_COUNT } from "@/components/DataDictionary/components/TableCell/components/DetailCell/constants";
import { FieldCell } from "@/components/DataDictionary/components/TableCell/components/FieldCell/fieldCell";
import { buildRequired } from "@/components/DataDictionary/components/TableCell/components/FieldCell/utils";
import { mergeAppTheme } from "@/theme/theme";
import type {
  Attribute,
  RequirementLabel,
} from "@/viewModelBuilders/dataDictionaryMapper/types";
import { REQUIREMENT_LABEL } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { ThemeProvider } from "@mui/material";
import type { CellContext, Row } from "@tanstack/react-table";
import { fireEvent, render, screen, within } from "@testing-library/react";

// MarkdownCell loads ESM-only markdown packages that Jest can't require; the location name it renders isn't under test.
jest.mock(
  "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell",
  () => ({ MarkdownCell: (): null => null })
);
jest.mock("next/router", () => ({
  useRouter: (): { query: object } => ({ query: {} }),
}));

// The cell's styles read breakpoints from the theme.
const THEME = mergeAppTheme();
const TWO_BIO_NETWORKS = ["Adipose", "Gut"];

function makeRow(
  level: RequirementLabel,
  bioNetworks?: string[]
): Row<Attribute> {
  return {
    columnFiltersMeta: {},
    getIsExpanded: () => false,
    getValue: () => level,
    original: {
      annotations: bioNetworks ? { bioNetworks } : undefined,
      description: "",
      locationName: "obs.donor_id",
      multivalued: false,
      name: "donor_id",
      range: "string",
      title: "Donor ID",
    },
  } as unknown as Row<Attribute>;
}

function renderFieldCell(
  level: RequirementLabel,
  bioNetworks?: string[]
): void {
  const context = {
    row: makeRow(level, bioNetworks),
    table: { getState: () => ({}) },
  } as unknown as CellContext<Attribute, unknown>;
  render(
    <ThemeProvider theme={THEME}>
      <FieldCell {...context} />
    </ThemeProvider>
  );
}

describe("buildRequired", () => {
  it("builds a default status chip for a recommended field", () => {
    expect(buildRequired(makeRow(REQUIREMENT_LABEL.RECOMMENDED))).toEqual({
      chip: { color: "default", label: "Recommended" },
    });
  });

  it("builds a warning status chip for a strongly recommended field", () => {
    expect(
      buildRequired(makeRow(REQUIREMENT_LABEL.STRONGLY_RECOMMENDED))
    ).toEqual({
      chip: { color: "warning", label: "Strongly Recommended" },
    });
  });

  it("labels a field required by every BioNetwork 'Required (All)', with no tooltip", () => {
    const bioNetworks = Array.from(
      { length: BIO_NETWORK_COUNT },
      (_, i) => `Network ${i}`
    );
    expect(
      buildRequired(makeRow(REQUIREMENT_LABEL.REQUIRED, bioNetworks))
    ).toEqual({
      chip: { color: "error", label: "Required (All)" },
    });
  });

  it("labels a field required by some BioNetworks with their count, and a tooltip naming them", () => {
    expect(
      buildRequired(makeRow(REQUIREMENT_LABEL.REQUIRED, TWO_BIO_NETWORKS))
    ).toEqual({
      chip: { color: "error", label: "Required (2)", tabIndex: 0 },
      tooltip: {
        description: "Adipose, Gut",
        title: `Required for 2 of ${BIO_NETWORK_COUNT} BioNetworks`,
      },
    });
  });
});

describe("FieldCell", () => {
  it("renders the requirement as a status chip in the level's colour", () => {
    renderFieldCell(REQUIREMENT_LABEL.STRONGLY_RECOMMENDED);
    const chip = screen
      .getByText("Strongly Recommended")
      .closest(".MuiChip-root");
    expect(chip).toHaveStyle({
      backgroundColor: PALETTE.WARNING_LIGHT,
      boxShadow: `0 0 0 2px ${PALETTE.COMMON_WHITE}`,
    });
  });

  it("names the BioNetworks a partly required field applies to, and shows them in a tooltip on hover", async () => {
    renderFieldCell(REQUIREMENT_LABEL.REQUIRED, TWO_BIO_NETWORKS);
    const title = `Required for 2 of ${BIO_NETWORK_COUNT} BioNetworks`;
    const label = screen.getByText("Required (2)");
    const chip = label.closest(".MuiChip-root");
    expect(chip).toHaveStyle({
      backgroundColor: PALETTE.ALERT_LIGHT,
      boxShadow: `0 0 0 2px ${PALETTE.COMMON_WHITE}`,
    });
    expect(chip).toHaveTextContent(`Required (2): ${title}: Adipose, Gut`);
    fireEvent.mouseOver(label);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(title);
  });

  it("shows the tooltip's BioNetworks in smoke dark", async () => {
    renderFieldCell(REQUIREMENT_LABEL.REQUIRED, TWO_BIO_NETWORKS);
    fireEvent.mouseOver(screen.getByText("Required (2)"));
    const tooltip = await screen.findByRole("tooltip");
    expect(within(tooltip).getByText("Adipose, Gut")).toHaveStyle({
      color: PALETTE.SMOKE_DARK,
    });
  });

  it("wraps the location name and the status chip in a top-aligned row", () => {
    renderFieldCell(REQUIREMENT_LABEL.RECOMMENDED);
    expect(
      screen.getByText("Recommended").closest(".MuiStack-root")
    ).toHaveStyle({
      alignItems: "flex-start",
      flexDirection: "row",
      flexWrap: "wrap",
    });
  });
});
