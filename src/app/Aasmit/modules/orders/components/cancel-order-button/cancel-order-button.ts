import { Component, inject, input, output, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { CustomerOrder } from '../../models/customer-order.model';
import { CustomerOrderService } from '../../services/customer-order.service';

/** Cancels an order of the shopper after asking why. */
@Component({
  selector: 'app-cancel-order-button',
  imports: [ReasonDialog],
  templateUrl: './cancel-order-button.html',
})
export class CancelOrderButton {
  private readonly customerOrder = inject(CustomerOrderService);

  readonly orderNumber = input.required<string>();
  readonly cancelled = output<CustomerOrder>();

  protected readonly isAsking = signal(false);
  protected readonly problem = signal('');

  protected async cancel(reason: string): Promise<void> {
    this.isAsking.set(false);
    this.problem.set('');
    try {
      this.cancelled.emit(await this.customerOrder.cancel(this.orderNumber(), reason));
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
