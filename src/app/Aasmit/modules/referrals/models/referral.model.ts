export interface InviteReward {
  /** Null for the shopper who joined with an invite. */
  friendName: string | null;
  amount: number;
  joinedAt: string;
  /** Set when the money is in the wallet. */
  paidAt: string | null;
}

export interface Invites {
  code: string;
  amount: number;
  rewards: InviteReward[];
}
