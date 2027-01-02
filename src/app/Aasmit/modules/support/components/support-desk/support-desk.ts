import { Component, inject, input } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { UserRole } from '@users/core/models/session.model';
import { SupportTicketDetails } from '../../models/support-ticket.model';
import { SupportTicketService } from '../../services/support-ticket.service';
import { SupportTicketCard } from '../support-ticket-card/support-ticket-card';
import { SupportTicketForm } from '../support-ticket-form/support-ticket-form';

@Component({
  selector: 'app-support-desk',
  imports: [SupportTicketCard, SupportTicketForm],
  templateUrl: './support-desk.html',
  styleUrl: './support-desk.css',
})
export class SupportDesk {
  private readonly supportTicket = inject(SupportTicketService);

  /** As whom the person asks. One browser can have a shopper and a seller. */
  readonly role = input.required<UserRole>();
  protected readonly tickets = this.supportTicket.ownTickets(this.role);
  protected readonly action = new ApiAction();

  protected async send(details: SupportTicketDetails, form: SupportTicketForm): Promise<void> {
    const isSent = await this.action.run(() => this.supportTicket.create(this.role(), details));
    if (!isSent) return;
    form.clear();
    this.tickets.reload();
  }
}
