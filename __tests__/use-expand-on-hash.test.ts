import { useExpandOnHash } from "@/components/DataDictionary/components/TableCell/components/DetailCell/hooks/UseExpandOnHash/hook";
import type { UseExpandOnHash } from "@/components/DataDictionary/components/TableCell/components/DetailCell/hooks/UseExpandOnHash/types";
import type { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import type { Row } from "@tanstack/react-table";
import { act, renderHook, RenderHookResult } from "@testing-library/react";
import Router from "next/router";

const ROW_ID = "biosample_id";

function makeRow(): Row<Attribute> {
  return { id: ROW_ID, toggleExpanded: jest.fn() } as unknown as Row<Attribute>;
}

/**
 * Renders the hook and flushes the microtask in which it expands the row on mount.
 * @param row - Row.
 * @returns Render result.
 */
async function renderAndFlush(
  row: Row<Attribute>
): Promise<RenderHookResult<UseExpandOnHash, unknown>> {
  const rendered = renderHook(() => useExpandOnHash(row));
  await act(async () => {
    await Promise.resolve();
  });
  return rendered;
}

interface RowElement {
  disconnect: jest.Mock;
  element: HTMLElement;
  observe: jest.Mock;
  restore: () => void;
}

/**
 * Sets the URL hash, stubs ResizeObserver, and adds the row's element with a mocked scrollIntoView.
 * @param hash - URL hash, without the leading "#".
 * @returns The element, the observer's mocks, and a function that undoes the setup.
 */
function setUpRowElement(hash: string): RowElement {
  const originalResizeObserver = window.ResizeObserver;
  const observe = jest.fn();
  const disconnect = jest.fn();
  window.ResizeObserver = jest.fn(() => ({
    disconnect,
    observe,
    unobserve: jest.fn(),
  })) as unknown as typeof ResizeObserver;
  const element = document.createElement("div");
  element.id = ROW_ID;
  element.scrollIntoView = jest.fn();
  document.body.appendChild(element);
  window.history.replaceState(null, "", `/metadata/tier-1#${hash}`);
  return {
    disconnect,
    element,
    observe,
    restore: (): void => {
      element.remove();
      window.ResizeObserver = originalResizeObserver;
    },
  };
}

describe("useExpandOnHash", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/metadata/tier-1");
  });

  it("expands the row on mount when the URL hash matches its id", async () => {
    window.history.replaceState(null, "", `/metadata/tier-1#${ROW_ID}`);
    const row = makeRow();
    await renderAndFlush(row);
    expect(row.toggleExpanded).toHaveBeenCalledWith(true);
  });

  it("does not expand the row on mount when the hash differs", async () => {
    window.history.replaceState(null, "", "/metadata/tier-1#other_field");
    const row = makeRow();
    await renderAndFlush(row);
    expect(row.toggleExpanded).not.toHaveBeenCalled();
  });

  it("expands the row on Next.js's hashChangeStart event to its id", async () => {
    const row = makeRow();
    await renderAndFlush(row);
    expect(row.toggleExpanded).not.toHaveBeenCalled();
    act(() => {
      Router.events.emit("hashChangeStart", "/metadata/tier-1#other_field", {
        shallow: false,
      });
    });
    expect(row.toggleExpanded).not.toHaveBeenCalled();
    act(() => {
      Router.events.emit("hashChangeStart", `/metadata/tier-1#${ROW_ID}`, {
        shallow: false,
      });
    });
    expect(row.toggleExpanded).toHaveBeenCalledTimes(1);
    expect(row.toggleExpanded).toHaveBeenCalledWith(true);
  });

  it("stops listening to hashChangeStart on unmount", async () => {
    const row = makeRow();
    const { unmount } = await renderAndFlush(row);
    unmount();
    Router.events.emit("hashChangeStart", `/metadata/tier-1#${ROW_ID}`, {
      shallow: false,
    });
    expect(row.toggleExpanded).not.toHaveBeenCalled();
  });

  it("scrolls the expanded row into view when the hash matches its id", () => {
    const { disconnect, element, observe, restore } = setUpRowElement(ROW_ID);
    const row = makeRow();
    jest.useFakeTimers();
    try {
      const { result } = renderHook(() => useExpandOnHash(row));
      result.current.onExpanded();
      expect(element.scrollIntoView).toHaveBeenCalledTimes(1);
      expect(observe).toHaveBeenCalledWith(element);
      jest.runAllTimers();
      expect(disconnect).toHaveBeenCalled();
    } finally {
      jest.useRealTimers();
      restore();
    }
  });

  it("does not scroll the expanded row when the hash differs", () => {
    const { element, restore } = setUpRowElement("other_field");
    const row = makeRow();
    try {
      const { result } = renderHook(() => useExpandOnHash(row));
      result.current.onExpanded();
      expect(element.scrollIntoView).not.toHaveBeenCalled();
      expect(window.ResizeObserver).not.toHaveBeenCalled();
    } finally {
      restore();
    }
  });
});
