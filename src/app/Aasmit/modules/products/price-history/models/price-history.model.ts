export interface PricePoint {
  price: number;
  /** ISO date and time. The first price has none, because it was there before. */
  since?: string;
}

export interface PriceHistory {
  /** Id of the product. */
  id: string;
  /** Oldest first. The last one is in the future while a deal runs. */
  points: PricePoint[];
}
