import { Component, computed, inject, signal } from '@angular/core';
import { AddressCard } from '@modules/orders/components/address-card/address-card';
import { PostalAddress } from '@modules/orders/models/order.model';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '../../core/services/session.service';
import { CustomerService } from '../../services/customer.service';
import { AddressForm } from '../address-form/address-form';

@Component({
  selector: 'app-addresses-page',
  imports: [AddressCard, AddressForm, EmptyState, PageHeader],
  templateUrl: './addresses-page.html',
  styleUrl: './addresses-page.css',
})
export class AddressesPage {
  private readonly customer = inject(CustomerService);
  private readonly customerId = inject(SessionService).customerId;

  protected readonly addresses = computed(() => this.customer.addresses(this.customerId()));
  /** Id of the address in the form, or "new". */
  protected readonly editing = signal<string | null>(null);

  protected save(address: PostalAddress, id?: string): void {
    this.customer.saveAddress(this.customerId(), address, id);
    this.editing.set(null);
  }

  protected remove(id: string): void {
    this.customer.removeAddress(id);
  }
}
