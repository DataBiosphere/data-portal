/**
 * Returns the given URL's hash without its leading "#".
 * The hash is compared to row ids as is: no current dictionary row id has a character that a URL hash percent-encodes.
 * @param url - URL, absolute or relative to the current URL; defaults to the current URL.
 * @returns The hash.
 */
export function getHash(url = window.location.href): string {
  return new URL(url, window.location.href).hash.slice(1);
}

/**
 * Replaces the URL's hash, or removes it when the hash is empty, without scrolling or adding a history entry. Goes
 * around Next.js's router, which scrolls to the hash's element after every update; Next.js's own history state is
 * kept, with its path updated, so back and forward still restore the URL.
 * @param hash - Hash, without "#"; empty to remove it.
 */
export function replaceHash(hash: string): void {
  const { pathname, search } = window.location;
  const as = hash ? `${pathname}${search}#${hash}` : `${pathname}${search}`;
  window.history.replaceState({ ...window.history.state, as }, "", as);
}
