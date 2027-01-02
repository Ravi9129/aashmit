export interface CustomerNote {
  text: string;
  /** Name of the team member. */
  writtenBy: string;
  createdAt: string;
}

/** A shopper with what the team keeps about them. The shopper does not see the notes. */
export interface CustomerDetail {
  customer: {
    customerId: number;
    fullName: string;
    email: string;
    phone: string;
    isCashOnDeliveryBlocked: boolean;
  };
  /** Newest first. */
  notes: CustomerNote[];
}

/** What a shopper bought. */
export interface CustomerValue {
  customerId: number;
  fullName: string;
  phone: string;
  city: string;
  orders: number;
  cancelled: number;
  returned: number;
  spent: number;
  lastOrderAt: string;
}
