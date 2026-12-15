import { useEffect } from "react";
import { subscribeToViewMarginTransition } from "./utils";

/**
 * Moves open poppers, such as a filter menu, to their buttons after the list narrows or widens for the detail panel.
 */
// TODO: Remove once findable-ui's column filter menu follows its button when the layout around it shifts.
export const useRepositionPoppers = (): void => {
  useEffect(() => subscribeToViewMarginTransition(), []);
};
