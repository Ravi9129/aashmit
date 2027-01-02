/** A lower price when the bag has enough pieces. */
export interface QuantityOffer {
  /** Each number of pieces has one offer. */
  pieces: number;
  percent: number;
  isActive: boolean;
}
