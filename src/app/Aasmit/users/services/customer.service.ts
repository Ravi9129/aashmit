import { inject, Injectable } from '@angular/core';
import { PostalAddress } from '@modules/orders/models/order.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { CustomerProfile, SavedAddress } from '../models/customer.model';

/** Saved addresses and profile of the shopper. */
@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly addressRecords = inject(LocalCollectionService).open<SavedAddress>(
    'addresses',
    [],
  );
  private readonly profileRecords = inject(LocalCollectionService).open<CustomerProfile>(
    'profiles',
    [],
  );

  addresses(customerId: string): SavedAddress[] {
    return this.addressRecords.all().filter((address) => address.customerId === customerId);
  }

  saveAddress(customerId: string, address: PostalAddress, id = createId('ADR')): SavedAddress {
    const saved = { ...address, id, customerId };
    this.addressRecords.save(saved);
    return saved;
  }

  removeAddress(id: string): void {
    this.addressRecords.remove(id);
  }

  /** When the account is closed. */
  removeAll(customerId: string): void {
    this.addresses(customerId).forEach(({ id }) => this.addressRecords.remove(id));
    this.profileRecords.remove(customerId);
  }

  profile(customerId: string): CustomerProfile {
    return (
      this.profileRecords.find(customerId) ?? { id: customerId, fullName: '', phone: '', email: '' }
    );
  }

  saveProfile(profile: CustomerProfile): void {
    this.profileRecords.save(profile);
  }
}
