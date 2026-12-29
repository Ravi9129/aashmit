/** Whole percent. 0 when there is nothing to compare with. */
export function percent(part: number, whole: number): number {
  return whole ? Math.round((part / whole) * 100) : 0;
}
