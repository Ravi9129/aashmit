import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { OrderService } from '@modules/orders/services/order.service';
import { CustomerReportService } from '@modules/reports/services/customer-report.service';
import { SupportTicketService } from '@modules/support/services/support-ticket.service';
import { WalletService } from '@modules/wallet/services/wallet.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { SessionService } from '@users/core/services/session.service';
import { CustomerCareService } from '../../services/customer-care.service';
import { CustomerNotes } from '../customer-notes/customer-notes';

/** One shopper with orders, messages and notes. For the master team. */
@Component({
  selector: 'app-customer-page',
  imports: [
    ConsolePage,
    CustomerNotes,
    DecimalPipe,
    EmptyState,
    OrderTable,
    RouterLink,
    ToggleField,
  ],
  templateUrl: './customer-page.html',
  styleUrl: './customer-page.css',
})
export class CustomerPage {
  private readonly report = inject(CustomerReportService);
  private readonly order = inject(OrderService);
  private readonly ticket = inject(SupportTicketService);
  private readonly wallet = inject(WalletService);
  private readonly customerCare = inject(CustomerCareService);
  private readonly session = inject(SessionService);

  /** From the address. */
  readonly customerId = input.required<string>();

  protected readonly customer = computed(() =>
    this.report.customers().find(({ id }) => id === this.customerId()),
  );
  protected readonly orders = computed(() => this.order.ordersByCustomer(this.customerId()));
  protected readonly balance = computed(() => this.wallet.balance(this.customerId()));
  protected readonly tickets = computed(() =>
    this.ticket
      .tickets()
      .filter(({ owner }) => owner.role === 'customer' && owner.accountId === this.customerId()),
  );
  protected readonly care = computed(() => this.customerCare.careFor(this.customerId()));

  protected addNote(text: string): void {
    const name = this.session.sessionOf('master')?.name ?? '';
    this.customerCare.addNote(this.customerId(), text, name);
  }

  protected setCashOnDelivery(isAllowed: boolean): void {
    this.customerCare.setCashOnDelivery(this.customerId(), isAllowed);
  }
}
