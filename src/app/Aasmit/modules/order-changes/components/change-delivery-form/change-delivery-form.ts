import { Component, inject, input, linkedSignal, output, signal } from '@angular/core';
import { DeliveryAddress } from '@modules/orders/components/checkout-page/sections/delivery-address/delivery-address';
import { DeliveryNote } from '@modules/orders/components/delivery-note/delivery-note';
import { Order } from '@modules/orders/models/order.model';
import { SavedAddress } from '@users/models/customer.model';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { CustomerOrder } from '@modules/orders/models/customer-order.model';
import { CustomerOrderService } from '@modules/orders/services/customer-order.service';

/** Another saved or new address and a note for the courier, for an order that is not packed. */
@Component({
  selector: 'app-change-delivery-form',
  imports: [DeliveryAddress, DeliveryNote],
  templateUrl: './change-delivery-form.html',
  styleUrl: './change-delivery-form.css',
})
export class ChangeDeliveryForm {
  private readonly customerOrder = inject(CustomerOrderService);

  readonly order = input.required<Order>();
  readonly changed = output<CustomerOrder>();
  readonly closed = output<void>();
  protected readonly address = signal<SavedAddress | null>(null);
  protected readonly note = linkedSignal(() => this.order().deliveryNote ?? '');
  protected readonly problem = signal('');

  protected async save(): Promise<void> {
    const addressId = this.address()?.customerAddressId ?? null;
    this.problem.set('');
    try {
      this.changed.emit(
        await this.customerOrder.changeDelivery(this.order().id, addressId, this.note()),
      );
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
