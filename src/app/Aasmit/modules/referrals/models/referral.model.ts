/** A shopper who joined with the invite code of another shopper. */
export interface Referral {
  /** Account of the new shopper. */
  id: string;
  friendName: string;
  referrerId: string;
  /** What each of them gets, as it was when the friend joined. */
  amount: number;
  joinedOn: string;
}

export interface ReferralReward {
  id: string;
  label: string;
  amount: number;
  /** Set when the money is in the wallet. */
  readyOn?: string;
}
