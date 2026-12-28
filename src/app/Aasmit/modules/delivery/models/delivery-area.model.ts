/** How long delivery takes for PIN codes that start with some digits. */
export interface DeliveryArea {
  id: string;
  name: string;
  /** First digits of the PIN code. Empty for everywhere else. */
  pinPrefix: string;
  /** Days on the road, after packing. */
  days: number;
  isActive: boolean;
}
