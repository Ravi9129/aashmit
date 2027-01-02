export type CashDepositStatus = 'sent' | 'received' | 'rejected';

/** Cash a courier collected from shoppers and handed to Aasmit. */
export interface CashDeposit {
  cashDepositId: number;
  courierName: string;
  amount: number;
  reference: string;
  status: CashDepositStatus;
  statusReason: string;
  sentAt: string;
  orderNumbers: string[];
}

/** Cash that a courier still has. */
export interface CourierCash {
  courierId: number;
  courierName: string;
  orderCount: number;
  amount: number;
}

export interface CashAmounts {
  /** Still to be collected from shoppers. */
  toCollect: number;
  withCouriers: number;
  sent: number;
  received: number;
  couriers: CourierCash[];
}
