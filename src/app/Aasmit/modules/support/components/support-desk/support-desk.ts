import { Component, computed, inject, input } from '@angular/core';
import { UserRole } from '@users/core/models/session.model';
import { SessionService } from '@users/core/services/session.service';
import { SupportTicketDetails } from '../../models/support-ticket.model';
import { SupportTicketService } from '../../services/support-ticket.service';
import { SupportTicketCard } from '../support-ticket-card/support-ticket-card';
import { SupportTicketForm } from '../support-ticket-form/support-ticket-form';

/** Own tickets of the signed-in person, and a form for a new one. */

@Component({
  selector: 'app-support-desk',
  imports: [SupportTicketCard, SupportTicketForm],
  templateUrl: './support-desk.html',
  styleUrl: './support-desk.css',
})
export class SupportDesk {
  private readonly supportTicket = inject(SupportTicketService);
  private readonly sessionService = inject(SessionService);
  /** As whom the person asks. One browser can have a shopper and a seller. */
  readonly role = input.required<UserRole>();
  private readonly session = computed(() => this.sessionService.sessionOf(this.role()));
  protected readonly tickets = computed(() => this.supportTicket.ticketsOf(this.session()));

  protected send(details: SupportTicketDetails): void {
    const session = this.session();
    if (session) this.supportTicket.create(session, details);
  }
}
