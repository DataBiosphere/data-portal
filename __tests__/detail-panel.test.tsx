import { DetailPanel } from "@/components/DataDictionary/components/TableCell/components/DetailPanel/detailPanel";
import {
  buildExample,
  buildFieldUrl,
} from "@/components/DataDictionary/components/TableCell/components/DetailPanel/utils";
import { mergeAppTheme } from "@/theme/theme";
import { COLUMN_IDENTIFIERS } from "@/viewModelBuilders/dataDictionaryMapper/columnIds";
import type { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { REQUIREMENT_LABEL } from "@/viewModelBuilders/dataDictionaryMapper/types";
import { ThemeProvider } from "@mui/material";
import type { Row, Table } from "@tanstack/react-table";
import { act, fireEvent, render, screen } from "@testing-library/react";
import copy from "copy-to-clipboard";

// MarkdownCell loads ESM-only markdown packages that Jest can't require; the markdown it renders isn't under test.
jest.mock(
  "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell",
  () => ({ MarkdownCell: (): null => null })
);
jest.mock("next/router", () => ({
  __esModule: true,
  default: { events: { off: jest.fn(), on: jest.fn() } },
  useRouter: (): { query: object } => ({ query: {} }),
}));
jest.mock("copy-to-clipboard", () => jest.fn(() => true));

const ROW_ID = "batch_condition";
const THEME = mergeAppTheme();

interface RowOptions {
  bioNetworks?: string[] | null;
  example?: string;
  examples?: string[];
  isExpanded?: boolean;
  required?: string;
  values?: string;
}

function makeRow({
  bioNetworks = ["Adipose", "Gut"],
  example,
  examples,
  isExpanded = true,
  required = REQUIREMENT_LABEL.RECOMMENDED,
  values,
}: RowOptions = {}): Row<Attribute> {
  const columnValues: Record<string, unknown> = {
    [COLUMN_IDENTIFIERS.BIO_NETWORK]: bioNetworks,
    [COLUMN_IDENTIFIERS.REQUIRED]: required,
    [COLUMN_IDENTIFIERS.SOURCE]: "HCA",
  };
  return {
    getIsExpanded: () => isExpanded,
    getValue: (columnId: string) => columnValues[columnId],
    id: ROW_ID,
    original: {
      annotations: bioNetworks ? { bioNetworks } : undefined,
      description: "",
      example,
      examples,
      locationName: "uns.batch_condition",
      multivalued: true,
      name: ROW_ID,
      range: "string",
      title: "Batch Condition",
      values,
    },
    toggleExpanded: jest.fn(),
  } as unknown as Row<Attribute>;
}

/**
 * Makes a table whose `getRow` returns the given row.
 * @param row - Row.
 * @returns Table.
 */
function makeTable(row: Row<Attribute>): Table<Attribute> {
  return {
    getAllColumns: () => [],
    getRow: () => row,
  } as unknown as Table<Attribute>;
}

function renderDetailPanel(
  row: Row<Attribute>,
  onParentClick = jest.fn()
): void {
  render(
    <ThemeProvider theme={THEME}>
      <div onClick={onParentClick}>
        <DetailPanel row={row} table={makeTable(row)} />
      </div>
    </ThemeProvider>
  );
}

/**
 * Appends a field row of the dictionary's table to the document, outside the panel.
 * @returns The field row.
 */
function appendFieldRow(): HTMLElement {
  const tableBody = document.createElement("div");
  tableBody.className = "MuiTableBody-root";
  const fieldRow = document.createElement("div");
  fieldRow.className = "MuiTableRow-root";
  tableBody.appendChild(fieldRow);
  document.body.appendChild(tableBody);
  return fieldRow;
}

/**
 * Waits for MUI's ClickAwayListener, which starts listening after a timeout so the click that opened the panel does
 * not close it.
 */
async function waitForClickAwayListener(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

beforeEach(() => {
  window.history.replaceState(null, "", "/metadata/tier-1");
  jest.mocked(copy).mockClear();
});

describe("DetailPanel", () => {
  it("is absent while the row is collapsed", () => {
    renderDetailPanel(makeRow({ isExpanded: false }));
    expect(screen.queryByText("Batch Condition")).not.toBeInTheDocument();
  });

  it("shows the field's key, requirement, type, source and BioNetworks", () => {
    renderDetailPanel(makeRow());
    expect(
      screen.getByRole("heading", { name: "Batch Condition" })
    ).toBeVisible();
    for (const label of [
      "Key",
      "Requirement",
      "Type",
      "Source",
      "BioNetworks",
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByText("string (multivalued)")).toBeInTheDocument();
    expect(screen.getByText("HCA")).toBeInTheDocument();
    expect(screen.getByText("Adipose, Gut")).toBeInTheDocument();
    expect(screen.queryByText("AnnData location")).not.toBeInTheDocument();
  });

  it("leaves out the BioNetworks fact for a field with no BioNetworks", () => {
    renderDetailPanel(makeRow({ bioNetworks: null }));
    expect(screen.getByText("Type")).toBeInTheDocument();
    expect(screen.queryByText("BioNetworks")).not.toBeInTheDocument();
  });

  it("shows only the sections the field has", () => {
    renderDetailPanel(makeRow({ values: "Any covariate key." }));
    expect(screen.getByText("Allowed values")).toBeInTheDocument();
    expect(screen.queryByText("Example")).not.toBeInTheDocument();
    expect(screen.queryByText("Rationale")).not.toBeInTheDocument();
  });

  it("lays the examples out in a row", () => {
    renderDetailPanel(makeRow({ example: "H_1; H_2" }));
    expect(screen.getByText("H_1").parentElement).toHaveStyle({
      flexDirection: "row",
    });
  });

  it("shows each item of the examples list as its own example, keeping an item that contains a semicolon whole", () => {
    renderDetailPanel(makeRow({ examples: ["H_1; H_2", "H_3"] }));
    expect(screen.getByText("Example")).toBeInTheDocument();
    expect(screen.getByText("H_1; H_2")).toBeInTheDocument();
    expect(screen.getByText("H_3")).toBeInTheDocument();
  });

  it("collapses the row when the close button is clicked", () => {
    const row = makeRow();
    renderDetailPanel(row);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(row.toggleExpanded).toHaveBeenCalledWith(false);
  });

  it("collapses the row when Escape is pressed", () => {
    const row = makeRow();
    renderDetailPanel(row);
    fireEvent.keyDown(
      screen.getByRole("heading", { name: "Batch Condition" }),
      {
        key: "Escape",
      }
    );
    expect(row.toggleExpanded).toHaveBeenCalledWith(false);
  });

  it("leaves focus where the user put it when the panel closes", async () => {
    const link = document.createElement("a");
    link.href = "#field";
    document.body.appendChild(link);
    link.focus();
    const search = document.createElement("input");
    document.body.appendChild(search);
    const row = makeRow();
    const { rerender } = render(
      <ThemeProvider theme={THEME}>
        <DetailPanel row={row} table={makeTable(row)} />
      </ThemeProvider>
    );
    search.focus();
    const closedRow = makeRow({ isExpanded: false });
    await act(async () => {
      rerender(
        <ThemeProvider theme={THEME}>
          <DetailPanel row={closedRow} table={makeTable(closedRow)} />
        </ThemeProvider>
      );
    });
    expect(search).toHaveFocus();
    link.remove();
    search.remove();
  });

  it("keeps a click in the panel from reaching the row", () => {
    const onParentClick = jest.fn();
    renderDetailPanel(makeRow(), onParentClick);
    fireEvent.click(screen.getByText("Type"));
    expect(onParentClick).not.toHaveBeenCalled();
  });

  it("collapses the row on a click outside the panel", async () => {
    const row = makeRow();
    renderDetailPanel(row);
    await waitForClickAwayListener();
    fireEvent.click(document.body);
    expect(row.toggleExpanded).toHaveBeenCalledWith(false);
  });

  it("collapses the row on the first click outside after a click inside", async () => {
    const row = makeRow();
    renderDetailPanel(row);
    await waitForClickAwayListener();
    fireEvent.click(screen.getByRole("heading", { level: 2 }));
    fireEvent.click(document.body);
    expect(row.toggleExpanded).toHaveBeenCalledWith(false);
  });

  it("stays open on a click on its blank space, below short content", async () => {
    const row = makeRow();
    renderDetailPanel(row);
    await waitForClickAwayListener();
    const paper = document.querySelector(".MuiDrawer-paper");
    if (!paper) throw new Error("The panel's paper is missing.");
    fireEvent.click(paper);
    expect(row.toggleExpanded).not.toHaveBeenCalled();
  });

  it("stays open on a tap on its blank space", async () => {
    const row = makeRow();
    renderDetailPanel(row);
    await waitForClickAwayListener();
    const paper = document.querySelector(".MuiDrawer-paper");
    if (!paper) throw new Error("The panel's paper is missing.");
    fireEvent.touchStart(paper);
    fireEvent.touchEnd(paper);
    expect(row.toggleExpanded).not.toHaveBeenCalled();
  });

  it("stays open on a click on the requirement chip's tooltip, which renders outside the panel", async () => {
    const row = makeRow({ required: REQUIREMENT_LABEL.REQUIRED });
    renderDetailPanel(row);
    await waitForClickAwayListener();
    fireEvent.mouseOver(screen.getByText("Required (2)"));
    fireEvent.click(await screen.findByRole("tooltip"));
    expect(row.toggleExpanded).not.toHaveBeenCalled();
  });

  it("leaves a click on a field row to that row's own handler", async () => {
    const row = makeRow();
    renderDetailPanel(row);
    const fieldRow = appendFieldRow();
    await waitForClickAwayListener();
    fireEvent.click(fieldRow);
    expect(row.toggleExpanded).not.toHaveBeenCalled();
    fieldRow.remove();
  });

  it("copies the field's URL", async () => {
    renderDetailPanel(makeRow());
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    });
    expect(copy).toHaveBeenCalledWith(
      `http://localhost/metadata/tier-1#${ROW_ID}`
    );
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Link Copied");
  });

  it("puts the field's id in the URL's hash when the link is copied, keeping the router's state", async () => {
    window.history.replaceState({ key: "next" }, "", "/metadata/tier-1?a=1");
    const historyLength = window.history.length;
    renderDetailPanel(makeRow());
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    });
    expect(window.location.pathname + window.location.search).toBe(
      "/metadata/tier-1?a=1"
    );
    expect(window.location.hash).toBe(`#${ROW_ID}`);
    expect(window.history.state).toEqual({
      as: `/metadata/tier-1?a=1#${ROW_ID}`,
      key: "next",
    });
    expect(window.history).toHaveLength(historyLength);
  });

  it("leaves the URL alone when the copy fails", async () => {
    jest.mocked(copy).mockReturnValueOnce(false);
    renderDetailPanel(makeRow());
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    });
    expect(window.location.hash).toBe("");
  });

  it("opens the panel when the URL hash is the field's id", async () => {
    window.history.replaceState(null, "", `/metadata/tier-1#${ROW_ID}`);
    const row = makeRow({ isExpanded: false });
    renderDetailPanel(row);
    await act(async () => {
      await Promise.resolve();
    });
    expect(row.toggleExpanded).toHaveBeenCalledWith(true);
  });
});

describe("buildFieldUrl", () => {
  it("links to the field on the current page, without the page's query or hash", () => {
    window.history.replaceState(
      null,
      "",
      "/metadata/tier-1?filter=required#study_pi"
    );
    expect(buildFieldUrl(ROW_ID)).toBe(
      `http://localhost/metadata/tier-1#${ROW_ID}`
    );
  });
});

describe("buildExample", () => {
  it("returns the examples list as is", () => {
    expect(buildExample(makeRow({ examples: ["a; b", "c"] }).original)).toEqual(
      ["a; b", "c"]
    );
  });

  it("splits the example string on semicolons when there is no examples list", () => {
    expect(buildExample(makeRow({ example: "a; b" }).original)).toEqual([
      "a",
      "b",
    ]);
  });

  it("returns no examples for a field with neither", () => {
    expect(buildExample(makeRow().original)).toEqual([]);
  });
});
