import { DATA_DICTIONARY_VIEW_CLASS_NAME } from "@/views/DataDictionaryView/constants";

/**
 * Fires a window resize once the view's margin transition ends, so an open popper, such as a filter menu, moves to
 * where its button now is. Poppers re-measure on resize but not when the layout around them shifts.
 * @param event - Transition end event.
 */
export function repositionPoppers(event: TransitionEvent): void {
  if (event.propertyName !== "margin-right") return;
  if (!(event.target instanceof Element)) return;
  if (!event.target.classList.contains(DATA_DICTIONARY_VIEW_CLASS_NAME)) return;
  window.dispatchEvent(new Event("resize"));
}

/**
 * Listens for the end of the view's margin transition, which runs as the detail panel opens or closes.
 * @returns Function that stops listening.
 */
export function subscribeToViewMarginTransition(): () => void {
  document.addEventListener("transitionend", repositionPoppers);
  return () => document.removeEventListener("transitionend", repositionPoppers);
}
