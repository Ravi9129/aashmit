import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { UserRole } from '@users/core/models/session.model';
import { SUPPORT_STATUS_LABELS } from '../../data/support-status.data';
import { SupportMessage, SupportTicket } from '../../models/support-ticket.model';
import { SupportTicketService } from '../../services/support-ticket.service';

@Component({
  selector: 'app-support-ticket-card',
  imports: [DatePipe, StatusBadge],
  templateUrl: './support-ticket-card.html',
  styleUrl: './support-ticket-card.css',
})
export class SupportTicketCard {
  private readonly supportTicket = inject(SupportTicketService);

  readonly ticket = input.required<SupportTicket>();
  /** Who reads it now. The master team answers, everyone else owns the ticket. */
  readonly viewer = input.required<UserRole>();
  /** After a reply, or when it was closed. */
  readonly changed = output<void>();

  protected readonly action = new ApiAction();
  protected readonly status = computed(() => SUPPORT_STATUS_LABELS[this.ticket().status]);

  protected authorOf({ sender }: SupportMessage): string {
    if (sender === (this.viewer() === 'master' ? 'team' : 'owner')) return 'You';
    return sender === 'team' ? 'Aasmit team' : this.ticket().ownerName;
  }

  protected async reply(event: Event, field: HTMLTextAreaElement): Promise<void> {
    event.preventDefault();
    const text = field.value.trim();
    if (!text) return;
    if (await this.save((role, id) => this.supportTicket.reply(role, id, text))) field.value = '';
  }

  protected close(): Promise<boolean> {
    return this.save((role, id) => this.supportTicket.close(role, id));
  }

  private async save(work: (role: UserRole, id: number) => Promise<void>): Promise<boolean> {
    const isDone = await this.action.run(() => work(this.viewer(), this.ticket().supportTicketId));
    if (isDone) this.changed.emit();
    return isDone;
  }
}
