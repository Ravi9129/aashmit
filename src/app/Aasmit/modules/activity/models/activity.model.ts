/** One change made in the master area. */
export interface Activity {
  id: string;
  /** Name of the person who was signed in. */
  person: string;
  /** Part of the store, such as "Coupons". */
  area: string;
  recordId: string;
  /** For example "isActive: false". */
  change: string;
  on: string;
}
