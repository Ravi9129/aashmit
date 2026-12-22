import { Component, computed, inject, signal } from '@angular/core';
import { SupportTicketCard } from '@modules/support/components/support-ticket-card/support-ticket-card';
import { SupportTicketService } from '@modules/support/services/support-ticket.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';

/** Questions of shoppers, sellers and vendors. */

@Component({
  selector: 'app-master-support-page',
  imports: [ConsolePage, EmptyState, SupportTicketCard, ToggleField],
  templateUrl: './master-support-page.html',
  styleUrl: './master-support-page.css',
})
export class MasterSupportPage {
  private readonly supportTicket = inject(SupportTicketService);
  protected readonly onlyOpen = signal(true);
  protected readonly tickets = computed(() =>
    this.supportTicket.tickets().filter(({ status }) => !this.onlyOpen() || status === 'open'),
  );
}
