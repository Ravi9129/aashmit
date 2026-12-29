import { Component, inject, input, linkedSignal, output, signal } from '@angular/core';
import { DeliveryAddress } from '@modules/orders/components/checkout-page/sections/delivery-address/delivery-address';
import { DeliveryNote } from '@modules/orders/components/delivery-note/delivery-note';
import { Order } from '@modules/orders/models/order.model';
import { SavedAddress } from '@users/models/customer.model';
import { OrderChangeService } from '../../services/order-change.service';

/** Another saved or new address and a note for the courier, for an order that is not packed. */
@Component({
  selector: 'app-change-delivery-form',
  imports: [DeliveryAddress, DeliveryNote],
  templateUrl: './change-delivery-form.html',
  styleUrl: './change-delivery-form.css',
})
export class ChangeDeliveryForm {
  private readonly orderChange = inject(OrderChangeService);
  readonly order = input.required<Order>();
  readonly closed = output<void>();

  protected readonly address = signal<SavedAddress | null>(null);
  protected readonly note = linkedSignal(() => this.order().deliveryNote ?? '');
  protected readonly problem = signal('');

  protected save(): void {
    const chosen = this.address();
    let address = this.order().address;
    if (chosen) {
      const { id: _id, customerId: _customerId, ...postal } = chosen;
      address = postal;
    }
    const problem = this.orderChange.change(this.order().id, address, this.note());
    this.problem.set(problem ?? '');
    if (!problem) this.closed.emit();
  }
}
