export interface WalletEntry {
  id: string;
  label: string;
  /** Below 0 when money was used. */
  amount: number;
  /** ISO date and time. */
  on: string;
  path?: string;
}
