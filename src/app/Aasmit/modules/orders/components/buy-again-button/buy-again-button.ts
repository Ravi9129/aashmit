import { Component, inject, input, signal } from '@angular/core';
import { CartService } from '@modules/products/bag/services/cart.service';
import { Order } from '../../models/order.model';
import { ReorderService } from '../../services/reorder.service';

/** Adds every product of an order to the bag again. */
@Component({
  selector: 'app-buy-again-button',
  templateUrl: './buy-again-button.html',
  styleUrl: './buy-again-button.css',
})
export class BuyAgainButton {
  private readonly reorder = inject(ReorderService);
  private readonly cart = inject(CartService);

  readonly order = input.required<Order>();
  protected readonly missing = signal<string[]>([]);

  protected buyAgain(): void {
    const { lines } = this.order();
    this.missing.set(this.reorder.addToBag(this.order()));
    if (this.missing().length < lines.length) this.cart.isOpen.set(true);
  }
}
