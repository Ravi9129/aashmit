/** How long delivery takes for PIN codes that start with some digits. */
export interface DeliveryArea {
  deliveryAreaId: number;
  name: string;
  /** First digits of the PIN code. Empty for everywhere else. */
  pinPrefix: string;
  /** Days on the road, after packing. */
  days: number;
  isActive: boolean;
}
