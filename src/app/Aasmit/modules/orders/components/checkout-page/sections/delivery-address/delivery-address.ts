import { Component, computed, inject, input, output, signal } from '@angular/core';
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

  readonly customerId = input.required<string>();
  readonly selectedId = input<string>();
  readonly chosen = output<SavedAddress>();

  protected readonly addresses = computed(() => this.customer.addresses(this.customerId()));
  protected readonly isAdding = signal(false);

  protected save(address: PostalAddress): void {
    this.chosen.emit(this.customer.saveAddress(this.customerId(), address));
    this.isAdding.set(false);
  }
}
