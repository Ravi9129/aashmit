import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { AddressCard } from '@modules/orders/components/address-card/address-card';
import { PostalAddress } from '@modules/orders/models/order.model';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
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

  protected readonly addresses = this.customer.addresses;
  /** Number of the address in the form, or "new". */
  protected readonly editing = signal<number | 'new' | null>(null);
  protected readonly problem = signal('');

  protected save(address: PostalAddress, customerAddressId?: number): Promise<void> {
    return this.run(async () => {
      await this.customer.saveAddress(address, customerAddressId);
      this.editing.set(null);
    });
  }

  protected remove(customerAddressId: number): Promise<void> {
    return this.run(() => this.customer.removeAddress(customerAddressId));
  }

  private async run(work: () => Promise<void>): Promise<void> {
    this.problem.set('');
    try {
      await work();
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
