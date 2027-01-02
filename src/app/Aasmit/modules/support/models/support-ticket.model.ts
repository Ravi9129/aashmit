import { Session } from '@users/core/models/session.model';

export type SupportTicketStatus = 'open' | 'answered' | 'closed';

export interface SupportMessage {
  from: 'owner' | 'team';
  text: string;
  /** ISO date and time. */
  on: string;
}

/** A question of a shopper, seller, vendor or the delivery team to the Aasmit team. */
export interface SupportTicket {
  id: string;
  owner: Session;
  subject: string;
  /** Order number, or empty. */
  orderId: string;
  status: SupportTicketStatus;
  /** Oldest first. */
  messages: SupportMessage[];
}

export interface SupportTicketDetails {
  subject: string;
  orderId: string;
  text: string;
}
