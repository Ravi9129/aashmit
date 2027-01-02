/** Limits of the store. The API checks them. */
export interface StoreLimits {
  maximumQuantity: number;
  lowStock: number;
  sponsoredFirst: number;
  pointsSharePercent: number;
  membershipDays: number;
  dispatchDays: number;
  packingDays: number;
  laterDays: number;
  deliveryTries: number;
  latePercent: number;
  cancelledPercent: number;
  returnedPercent: number;
  lowestRating: number;
  bigDiscountPercent: number;
  problemOrders: number;
  salesDays: number;
  stockDays: number;
  minimumStock: number;
}
