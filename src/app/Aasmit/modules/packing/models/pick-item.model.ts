/** One colour and size to take from the shelf, for all orders together. */
export interface PickItem {
  productVariantId: number;
  name: string;
  color: string;
  size: string | null;
  quantity: number;
  orderNumbers: string[];
}
