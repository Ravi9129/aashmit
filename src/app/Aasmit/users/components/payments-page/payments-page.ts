import { Component, computed, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { CustomerOrderService } from '@modules/orders/services/customer-order.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { CustomerRefundService } from '../../services/customer-refund.service';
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
  private readonly refund = inject(CustomerRefundService);

  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  private readonly list = inject(CustomerOrderService).list(() => ({ pageSize: 100 }));
  protected readonly orders = computed(() => this.list.value().items);
  protected readonly refunds = this.refund.refunds.value;
  protected readonly upiId = this.refund.upiId;
  protected readonly problem = signal('');

  protected async saveUpiId(upiId: string): Promise<void> {
    this.problem.set('');
    try {
      await this.refund.saveUpiId(upiId);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
