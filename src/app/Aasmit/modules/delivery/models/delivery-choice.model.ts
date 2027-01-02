export type DeliveryTimeId = 'any' | 'morning' | 'afternoon' | 'evening';

/** When the shopper wants the parcel. */
export interface DeliveryChoice {
  /** Days after the earliest day. */
  laterDays: number;
  time: DeliveryTimeId;
}
