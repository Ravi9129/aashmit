export interface MembershipLevel {
  id: string;
  name: string;
  /** Spent in the last 12 months, in rupees. */
  from: number;
  /** Added to the normal reward points percent. */
  extraPercent: number;
}
