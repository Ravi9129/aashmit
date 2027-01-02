import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { UserRole } from '@users/core/models/session.model';
import { SupportTicket, SupportTicketDetails } from '../models/support-ticket.model';

const PATH = '/support/tickets';

/** Questions to the Aasmit team, and the answers. */
@Injectable({ providedIn: 'root' })
export class SupportTicketService {
  private readonly api = inject(ApiClient);

  /** Own questions of the signed-in person, last message first. */
  ownTickets(role: () => UserRole): ApiData<SupportTicket[]> {
    return this.api.load<SupportTicket[]>(() => ({ path: PATH, role: role() }), []);
  }

  /** Questions of everybody, for the master team. */
  allTickets(onlyOpen: () => boolean): ApiData<Page<SupportTicket>> {
    return this.api.loadAll<SupportTicket>(() => ({
      path: '/master/tickets',
      query: { status: onlyOpen() ? 'open' : undefined },
    }));
  }

  create(role: UserRole, { subject, orderNumber, text }: SupportTicketDetails): Promise<void> {
    const body = {
      subject: subject.trim(),
      orderNumber: orderNumber.trim() || null,
      text: text.trim(),
    };
    return this.api.send(this.api.postAs(role, PATH, body));
  }

  /** A new message of the owner opens the ticket again. */
  reply(role: UserRole, supportTicketId: number, text: string): Promise<void> {
    return this.api.send(
      this.api.postAs(role, `${this.pathOf(role)}/${supportTicketId}/messages`, { text }),
    );
  }

  close(role: UserRole, supportTicketId: number): Promise<void> {
    return this.api.send(
      this.api.postAs(role, `${this.pathOf(role)}/${supportTicketId}/close`, {}),
    );
  }

  private pathOf(role: UserRole): string {
    return role === 'master' ? '/master/tickets' : PATH;
  }
}
