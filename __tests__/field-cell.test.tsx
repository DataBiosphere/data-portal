import { BIO_NETWORK_COUNT } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/constants";
import { FieldCell } from "@/components/DataDictionary/components/TableCell/components/FieldCell/fieldCell";
import { buildRequired } from "@/components/DataDictionary/components/TableCell/components/FieldCell/utils";
import { mergeAppTheme } from "@/theme/theme";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import type {
  Attribute,
  RequirementLabel,
} from "@/viewModelBuilders/dataDictionaryMapper/types";
import { REQUIREMENT_LABEL } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { ThemeProvider } from "@mui/material";
import type { CellContext, Row } from "@tanstack/react-table";
import { act, fireEvent, render, screen } from "@testing-library/react";

// MarkdownCell loads ESM-only markdown packages that Jest can't require; the mock renders its value as plain text.
jest.mock(
  "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell",
  () => ({
    MarkdownCell: ({ getValue }: { getValue: () => string }): string =>
      getValue(),
  })
);
// The cell's detail panel subscribes to the router's hash events.
jest.mock("next/router", () => ({
  __esModule: true,
  default: { events: { off: jest.fn(), on: jest.fn() } },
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
    getCanExpand: () => true,
    getIsExpanded: () => false,
    getIsGrouped: () => false,
    getValue: (columnId: string) =>
      ({
        [COLUMN_IDENTIFIERS.BIO_NETWORK]: bioNetworks ?? [],
        [COLUMN_IDENTIFIERS.REQUIRED]: level,
        [COLUMN_IDENTIFIERS.SOURCE]: "HCA",
      })[columnId],
    id: "donor_id",
    original: {
      annotations: bioNetworks ? { bioNetworks } : undefined,
      description: "Donor identifier.",
      locationName: "obs.donor_id",
      multivalued: false,
      name: "donor_id",
      range: "string",
      title: "Donor ID",
    },
    toggleExpanded: jest.fn(),
  } as unknown as Row<Attribute>;
}

function renderFieldCell(
  level: RequirementLabel,
  bioNetworks?: string[],
  onParentClick = jest.fn()
): Row<Attribute> {
  const row = makeRow(level, bioNetworks);
  const context = {
    row,
    table: { getAllColumns: () => [], getState: () => ({}) },
  } as unknown as CellContext<Attribute, unknown>;
  render(
    <ThemeProvider theme={THEME}>
      <div onClick={onParentClick}>
        <FieldCell {...context} />
      </div>
    </ThemeProvider>
  );
  return row;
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

  it("shows a partly required field's count with no tooltip", async () => {
    renderFieldCell(REQUIREMENT_LABEL.REQUIRED, TWO_BIO_NETWORKS);
    const label = screen.getByText("Required (2)");
    const chip = label.closest(".MuiChip-root");
    expect(chip).toHaveStyle({ backgroundColor: PALETTE.ALERT_LIGHT });
    expect(chip).toHaveTextContent(/^Required \(2\)$/);
    expect(chip).not.toHaveAttribute("tabindex");
    fireEvent.mouseOver(label);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 200));
    });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("shows the title, key, description and requirement, and not the type", () => {
    renderFieldCell(REQUIREMENT_LABEL.RECOMMENDED);
    expect(screen.getByText("Donor ID")).toBeInTheDocument();
    expect(screen.getByText("obs.donor_id")).toBeInTheDocument();
    expect(screen.getByText("Donor identifier.")).toBeInTheDocument();
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.queryByText("string")).not.toBeInTheDocument();
  });

  it("toggles the row on a click, and keeps the click from the row's own handler", () => {
    const onParentClick = jest.fn();
    const row = renderFieldCell(
      REQUIREMENT_LABEL.RECOMMENDED,
      undefined,
      onParentClick
    );
    fireEvent.click(screen.getByText("Donor ID"));
    expect(row.toggleExpanded).toHaveBeenCalledTimes(1);
    expect(onParentClick).not.toHaveBeenCalled();
  });
});
