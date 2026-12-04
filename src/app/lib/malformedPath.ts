/**
 * A shared or creator link whose path does not decode (a "%" alone, half a UTF-8 sequence: /u/%E0%A4) made Next
 * throw while reading the route's param, a 500. Pure: src/proxy.ts sends such a link home instead.
 */
export function malformedPath(pathname: string): boolean {
  try {
    decodeURIComponent(pathname);
    return false;
  } catch {
    return true;
  }
}
