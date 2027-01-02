import { Component, inject, input, output, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { AddressForm } from '@users/components/address-form/address-form';
import { SavedAddress } from '@users/models/customer.model';
import { CustomerService } from '@users/services/customer.service';
import { PostalAddress } from '../../../../models/order.model';
import { AddressCard } from '../../../address-card/address-card';

/** Saved addresses to pick from, and a form for a new one. */

@Component({
  selector: 'app-delivery-address',
  imports: [AddressCard, AddressForm],
  templateUrl: './delivery-address.html',
  styleUrl: './delivery-address.css',
})
export class DeliveryAddress {
  private readonly customer = inject(CustomerService);

  readonly selectedId = input<number | null>();
  readonly chosen = output<SavedAddress>();
  protected readonly addresses = this.customer.addresses;
  protected readonly isAdding = signal(false);
  protected readonly problem = signal('');

  protected async save(address: PostalAddress): Promise<void> {
    this.problem.set('');
    try {
      this.chosen.emit(await this.customer.saveAddress(address));
      this.isAdding.set(false);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
