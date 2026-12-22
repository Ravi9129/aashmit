export type CashDepositStatus = 'sent' | 'received' | 'rejected';

/** Cash a courier collected from shoppers and handed to Aasmit. */
export interface CashDeposit {
  id: string;
  courierName: string;
  orderIds: string[];
  amount: number;
  reference: string;
  sentOn: string;
  status: CashDepositStatus;
  statusReason?: string;
}

/** Cash that a courier still has. */
export interface CourierCash {
  courierName: string;
  orderIds: string[];
  amount: number;
}
