/** A product that came back, with what to do about it. */
export interface ReturnInsight {
  productId: number;
  name: string;
  delivered: number;
  returned: number;
  /** Returned pieces of the delivered pieces. */
  percent: number;
  /** The reason given most often. */
  reason: string;
  advice: string;
}
