import { Component, inject, input, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { CartService } from '@modules/products/bag/services/cart.service';
import { Order } from '../../models/order.model';
import { CustomerOrderService } from '../../services/customer-order.service';

/** Adds every product of an order to the bag again. */
@Component({
  selector: 'app-buy-again-button',
  templateUrl: './buy-again-button.html',
  styleUrl: './buy-again-button.css',
})
export class BuyAgainButton {
  private readonly customerOrder = inject(CustomerOrderService);
  private readonly cart = inject(CartService);

  readonly order = input.required<Order>();
  protected readonly problem = signal('');

  protected async buyAgain(): Promise<void> {
    const { id, lines } = this.order();
    this.problem.set('');
    try {
      const missing = await this.customerOrder.buyAgain(id);
      if (missing.length) this.problem.set(`Not available now: ${missing.join(', ')}`);
      this.cart.reload();
      if (missing.length < lines.length) this.cart.isOpen.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
