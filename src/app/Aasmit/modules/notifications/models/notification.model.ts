export interface CustomerNotification {
  id: string;
  title: string;
  text: string;
  path: string;
  /** ISO date and time. Stock alerts have none: they stay until the shopper removes them. */
  on?: string;
  stockAlertId?: string;
}
