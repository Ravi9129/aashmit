/** When the shopper wants the parcel. */
export interface DeliveryChoice {
  /** Days after the earliest day. */
  laterDays: number;
  /** Null when any time is fine. */
  deliveryTimeId: number | null;
}

/** What shoppers can choose. */
export interface DeliveryChoices {
  maxLaterDays: number;
  times: { deliveryTimeId: number; label: string }[];
}
