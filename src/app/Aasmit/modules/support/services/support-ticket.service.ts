import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { Session } from '@users/core/models/session.model';
import {
  SupportMessage,
  SupportTicket,
  SupportTicketDetails,
} from '../models/support-ticket.model';

@Injectable({ providedIn: 'root' })
export class SupportTicketService {
  private readonly records = inject(LocalCollectionService).open<SupportTicket>(
    'support-tickets',
    [],
  );

  /** Last message first. */
  readonly tickets = computed(() =>
    [...this.records.all()].sort((a, b) =>
      b.messages.at(-1)!.on.localeCompare(a.messages.at(-1)!.on),
    ),
  );

  ticketsOf(owner: Session | null): SupportTicket[] {
    return this.tickets().filter(
      (ticket) => ticket.owner.accountId === owner?.accountId && ticket.owner.role === owner.role,
    );
  }

  create(owner: Session, { subject, orderId, text }: SupportTicketDetails): void {
    this.records.save({
      id: createId('SUP'),
      owner,
      subject: subject.trim(),
      orderId: orderId.trim(),
      status: 'open',
      messages: [this.message('owner', text)],
    });
  }

  /** A new message of the owner opens the ticket again. */
  reply(id: string, from: SupportMessage['from'], text: string): void {
    const ticket = this.records.find(id);
    if (!ticket || !text.trim()) return;
    this.records.update(id, {
      status: from === 'team' ? 'answered' : 'open',
      messages: [...ticket.messages, this.message(from, text)],
    });
  }

  close(id: string): void {
    this.records.update(id, { status: 'closed' });
  }

  private message(from: SupportMessage['from'], text: string): SupportMessage {
    return { from, text: text.trim(), on: new Date().toISOString() };
  }
}
