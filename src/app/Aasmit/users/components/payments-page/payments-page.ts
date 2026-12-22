import { Component, computed, inject } from '@angular/core';
import { OrderService } from '@modules/orders/services/order.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '../../core/services/session.service';
import { RefundService } from '../../services/refund.service';
import { PaymentHistory } from './sections/payment-history/payment-history';
import { RefundAccountForm } from './sections/refund-account-form/refund-account-form';
import { RefundList } from './sections/refund-list/refund-list';

/** What the shopper paid, and refunds. */

@Component({
  selector: 'app-payments-page',
  imports: [PageHeader, PaymentHistory, RefundAccountForm, RefundList],
  templateUrl: './payments-page.html',
  styleUrl: './payments-page.css',
})
export class PaymentsPage {
  private readonly order = inject(OrderService);
  private readonly refund = inject(RefundService);
  private readonly customerId = inject(SessionService).customerId;

  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly orders = computed(() => this.order.ordersByCustomer(this.customerId()));
  protected readonly refunds = computed(() => this.refund.refundsByCustomer(this.customerId()));
  protected readonly upiId = computed(() => this.refund.accountOf(this.customerId())?.upiId ?? '');

  protected saveUpiId(upiId: string): void {
    this.refund.saveAccount(this.customerId(), upiId);
  }
}
