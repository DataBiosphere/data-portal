import { DATA_DICTIONARY_FEATURES } from "@/viewModelBuilders/dataDictionaryMapper/tableFeatures";
import {
  getCoreRowModel,
  getExpandedRowModel,
  type Table,
  useReactTable,
} from "@tanstack/react-table";
import { act, renderHook, RenderHookResult } from "@testing-library/react";

interface Field {
  name: string;
}

const DATA: Field[] = [{ name: "a" }, { name: "b" }];

/**
 * Renders a table built with the data dictionary features, as findable-ui's `useTable` builds it.
 * @returns Render result.
 */
function renderTable(): RenderHookResult<Table<Field>, unknown> {
  return renderHook(() =>
    useReactTable<Field>({
      _features: DATA_DICTIONARY_FEATURES,
      columns: [{ accessorKey: "name" }],
      data: DATA,
      enableExpanding: true,
      getCoreRowModel: getCoreRowModel(),
      getExpandedRowModel: getExpandedRowModel(),
      getRowCanExpand: () => true,
      getRowId: (field) => field.name,
    })
  );
}

function getExpandedIds(table: Table<Field>): string[] {
  return DATA.map(({ name }) => name).filter((id) =>
    table.getRow(id).getIsExpanded()
  );
}

describe("one expanded row", () => {
  it("collapses the open row when another row opens", () => {
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded());
    act(() => result.current.getRow("b").toggleExpanded());
    expect(getExpandedIds(result.current)).toEqual(["b"]);
  });

  it("closes the open row on a second toggle", () => {
    const { result } = renderTable();
    act(() => result.current.getRow("b").toggleExpanded());
    act(() => result.current.getRow("b").toggleExpanded());
    expect(getExpandedIds(result.current)).toEqual([]);
  });

  it("collapses the open row when another row is expanded explicitly, as a URL anchor does", () => {
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded());
    act(() => result.current.getRow("b").toggleExpanded(true));
    expect(getExpandedIds(result.current)).toEqual(["b"]);
  });

  it("leaves the open row open when a closed row is collapsed", () => {
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded());
    act(() => result.current.getRow("b").toggleExpanded(false));
    expect(getExpandedIds(result.current)).toEqual(["a"]);
  });
});

describe("hash clearing", () => {
  beforeEach(() => {
    window.history.replaceState({ key: "next" }, "", "/metadata/tier-1?a=1");
  });

  /**
   * Puts the given hash in the URL, as a link to a field or an outline section does.
   * @param hash - Hash, without "#".
   */
  function setHash(hash: string): void {
    window.history.replaceState(
      { key: "next" },
      "",
      `/metadata/tier-1?a=1#${hash}`
    );
  }

  it("removes the hash when the row it names closes, keeping the query and the router's state", () => {
    setHash("a");
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded(true));
    act(() => result.current.getRow("a").toggleExpanded(false));
    expect(window.location.hash).toBe("");
    expect(window.location.search).toBe("?a=1");
    expect(window.history.state).toEqual({
      as: "/metadata/tier-1?a=1",
      key: "next",
    });
  });

  it("removes the hash when another row opens", () => {
    setHash("a");
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded(true));
    act(() => result.current.getRow("b").toggleExpanded());
    expect(window.location.hash).toBe("");
  });

  it("removes the hash when a search or filter resets the expanded rows", () => {
    setHash("a");
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded(true));
    act(() => result.current.resetExpanded());
    expect(window.location.hash).toBe("");
  });

  it("keeps the hash while the row it names is open", () => {
    setHash("a");
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded(true));
    expect(window.location.hash).toBe("#a");
  });

  it("keeps a hash that names no open row, such as an outline section's", () => {
    setHash("donor");
    const { result } = renderTable();
    act(() => result.current.getRow("a").toggleExpanded());
    act(() => result.current.getRow("a").toggleExpanded());
    expect(window.location.hash).toBe("#donor");
  });
});

describe("DATA_DICTIONARY_FEATURES", () => {
  it("keeps findable-ui's row preview and table download features", () => {
    const { result } = renderTable();
    expect(typeof result.current.getRow("a").getIsPreview).toBe("function");
    expect(typeof result.current.downloadData).toBe("function");
  });
});
