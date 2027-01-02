import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { PostalAddress } from '@modules/orders/models/order.model';
import { SessionService } from '../core/services/session.service';
import { CustomerProfile, SavedAddress } from '../models/customer.model';

const ADDRESS_PATH = '/customer/addresses';
const PROFILE_PATH = '/customer/profile';

/** Saved addresses and profile of the signed-in shopper. */
@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly addresses = this.api.load<SavedAddress[]>(
    () => (this.customerId() ? ADDRESS_PATH : undefined),
    [],
  );
  readonly profile = this.api.load<CustomerProfile>(
    () => (this.customerId() ? PROFILE_PATH : undefined),
    { fullName: '', email: '', phone: '' },
  );

  /** Adds an address, or changes the one with this number. */
  async saveAddress(address: PostalAddress, customerAddressId?: number): Promise<SavedAddress> {
    const { fullName, phone, line1, line2, city, state, pinCode } = address;
    const body = { fullName, phone, line1, line2, city, state, pinCode };
    const saved = await this.api.send(
      customerAddressId
        ? this.api.put<SavedAddress>(`${ADDRESS_PATH}/${customerAddressId}`, body)
        : this.api.post<SavedAddress>(ADDRESS_PATH, body),
    );
    this.addresses.reload();
    return saved;
  }

  async removeAddress(customerAddressId: number): Promise<void> {
    await this.api.send(this.api.delete(`${ADDRESS_PATH}/${customerAddressId}`));
    this.addresses.reload();
  }

  async saveProfile(fullName: string, phone: string): Promise<void> {
    await this.api.send(this.api.put(PROFILE_PATH, { fullName, phone }));
    this.profile.reload();
  }
}
