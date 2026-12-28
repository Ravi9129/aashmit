/** A lower price when the bag has enough pieces. */
export interface QuantityOffer {
  /** Same as the number of pieces, so each number has one offer. */
  id: string;
  pieces: number;
  percent: number;
  isActive: boolean;
}
