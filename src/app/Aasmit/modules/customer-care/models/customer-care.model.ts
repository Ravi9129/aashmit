export interface CustomerNote {
  text: string;
  /** Name of the team member. */
  writtenBy: string;
  on: string;
}

/** What the team keeps about a shopper. The shopper does not see it. */
export interface CustomerCare {
  /** Same as the customer id. */
  id: string;
  /** Newest first. */
  notes: CustomerNote[];
  isCashOnDeliveryBlocked: boolean;
}
