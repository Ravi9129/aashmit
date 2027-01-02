import { UserRole } from '@users/core/models/session.model';

export type SupportTicketStatus = 'open' | 'answered' | 'closed';

export interface SupportMessage {
  sender: 'owner' | 'team';
  text: string;
  createdAt: string;
}

/** A question of a shopper, seller, vendor or the delivery team to the Aasmit team. */
export interface SupportTicket {
  supportTicketId: number;
  ownerRole: UserRole;
  ownerName: string;
  subject: string;
  orderNumber: string | null;
  status: SupportTicketStatus;
  lastMessageAt: string;
  /** Oldest first. */
  messages: SupportMessage[];
}

export interface SupportTicketDetails {
  subject: string;
  orderNumber: string;
  text: string;
}
