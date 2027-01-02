/** One change made in the master area. The API writes it down. */
export interface Activity {
  /** Name of the person who was signed in. */
  person: string;
  /** Part of the store, such as "Coupons". */
  area: string;
  recordId: string;
  /** For example "isActive: false". */
  change: string;
  /** False when the API refused it. */
  isDone: boolean;
  createdAt: string;
}
