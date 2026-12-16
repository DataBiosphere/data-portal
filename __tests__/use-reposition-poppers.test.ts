import { DATA_DICTIONARY_VIEW_CLASS_NAME } from "@/views/DataDictionaryView/constants";
import { useRepositionPoppers } from "@/views/DataDictionaryView/hooks/UseRepositionPoppers/hook";
import { renderHook } from "@testing-library/react";

/**
 * Fires a transitionend event for the given property on the given element.
 * @param element - Element whose transition ended.
 * @param propertyName - Transitioned CSS property.
 */
function endTransition(element: Element, propertyName: string): void {
  const event = new Event("transitionend", { bubbles: true });
  Object.defineProperty(event, "propertyName", { value: propertyName });
  element.dispatchEvent(event);
}

describe("useRepositionPoppers", () => {
  const onResize = jest.fn();
  let view: HTMLElement;

  beforeEach(() => {
    onResize.mockClear();
    window.addEventListener("resize", onResize);
    view = document.createElement("div");
    view.className = DATA_DICTIONARY_VIEW_CLASS_NAME;
    document.body.appendChild(view);
  });

  afterEach(() => {
    window.removeEventListener("resize", onResize);
    view.remove();
  });

  it("fires a window resize when the view's margin transition ends", () => {
    renderHook(() => useRepositionPoppers());
    endTransition(view, "margin-right");
    expect(onResize).toHaveBeenCalledTimes(1);
  });

  it("ignores another property's transition on the view", () => {
    renderHook(() => useRepositionPoppers());
    endTransition(view, "opacity");
    expect(onResize).not.toHaveBeenCalled();
  });

  it("ignores a margin transition on another element", () => {
    renderHook(() => useRepositionPoppers());
    const other = document.createElement("div");
    view.appendChild(other);
    endTransition(other, "margin-right");
    expect(onResize).not.toHaveBeenCalled();
  });

  it("stops listening on unmount", () => {
    const { unmount } = renderHook(() => useRepositionPoppers());
    unmount();
    endTransition(view, "margin-right");
    expect(onResize).not.toHaveBeenCalled();
  });
});
