/** One colour and size to take from the shelf, for all orders together. */
export interface PickItem {
  key: string;
  name: string;
  option: string;
  quantity: number;
  orderIds: string[];
}
