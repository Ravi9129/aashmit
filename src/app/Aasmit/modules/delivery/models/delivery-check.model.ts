/** The day something arrives, or why it does not. */
export type DeliveryCheck =
  { arrivesOn: Date; problem?: never } | { problem: string; arrivesOn?: never };

/** What the API says about a PIN code. */
export interface DeliveryCheckAnswer {
  pinCode: string;
  isDelivered: boolean;
  /** ISO date. */
  arrivesOn: string | null;
}
