export interface MembershipLevel {
  membershipLevelId: number;
  name: string;
  /** Rupees spent in 12 months. 0 for the first level. */
  spentFrom: number;
  extraPercent: number;
  /** Points percent of this level, with the normal points. */
  rewardPercent: number;
}

/** Where the shopper stands. */
export interface Membership {
  spent: number;
  level: MembershipLevel;
  nextLevel: MembershipLevel | null;
  missingForNext: number;
  levels: MembershipLevel[];
}
