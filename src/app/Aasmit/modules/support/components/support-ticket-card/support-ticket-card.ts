import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { SUPPORT_STATUS_LABELS } from '../../data/support-status.data';
import { SupportMessage, SupportTicket } from '../../models/support-ticket.model';
import { SupportTicketService } from '../../services/support-ticket.service';

/** One ticket with its messages and a reply box. */

@Component({
  selector: 'app-support-ticket-card',
  imports: [DatePipe, StatusBadge],
  templateUrl: './support-ticket-card.html',
  styleUrl: './support-ticket-card.css',
})
export class SupportTicketCard {
  private readonly supportTicket = inject(SupportTicketService);
  readonly ticket = input.required<SupportTicket>();
  /** Who reads it now. */
  readonly viewer = input.required<SupportMessage['from']>();
  protected readonly status = computed(() => SUPPORT_STATUS_LABELS[this.ticket().status]);

  protected authorOf(message: SupportMessage): string {
    if (message.from === this.viewer()) return 'You';
    return message.from === 'team' ? 'Aasmit team' : this.ticket().owner.name;
  }

  protected reply(event: Event, field: HTMLTextAreaElement): void {
    event.preventDefault();
    this.supportTicket.reply(this.ticket().id, this.viewer(), field.value);
    field.value = '';
  }

  protected close(): void {
    this.supportTicket.close(this.ticket().id);
  }
}
