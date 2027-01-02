/** Someone of the delivery team who can sign in at /logistic/sign-in. */
export interface DeliveryMember {
  accountId: number;
  fullName: string;
  email: string;
  isActive: boolean;
}
