import "@testing-library/jest-dom";

/**
 * jsdom has no ResizeObserver, which findable-ui's chip tooltip hook uses to see whether a label is cut off. jsdom has
 * no layout either, so there is nothing to observe: the stub never calls back.
 */
class ResizeObserverStub {
  disconnect(): void {}
  observe(): void {}
  unobserve(): void {}
}

globalThis.ResizeObserver ??= ResizeObserverStub;
