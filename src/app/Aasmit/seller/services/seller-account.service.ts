import { computed, inject, Injectable } from '@angular/core';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { SELLER_ACCOUNTS } from '../data/seller-accounts.data';
import { SellerAccount, SellerDetails, SellerStatus } from '../models/seller-account.model';

@Injectable({ providedIn: 'root' })
export class SellerAccountService {
  private readonly records = inject(LocalCollectionService).open<SellerAccount>(
    'sellers',
    SELLER_ACCOUNTS,
  );

  readonly sellers = this.records.all;
  /** Everyone except our own store. */
  readonly otherSellers = computed(() => this.sellers().filter(({ id }) => id !== OWN_SELLER_ID));

  sellerById(id: string): SellerAccount | undefined {
    return this.records.find(id);
  }

  apply(details: SellerDetails): SellerAccount {
    const seller: SellerAccount = {
      ...details,
      id: createId('SEL'),
      status: 'in-review',
      appliedOn: new Date().toISOString(),
    };
    this.records.save(seller);
    return seller;
  }

  updateDetails(id: string, details: SellerDetails): void {
    const seller = this.sellerById(id);
    // A rejected seller who corrects the details goes back to the review list.
    const again = seller?.status === 'rejected';
    this.records.update(id, {
      ...details,
      ...(again && { status: 'in-review', statusReason: undefined }),
    });
  }

  setCashOnDelivery(id: string, isAllowed: boolean): void {
    this.records.update(id, { cashOnDeliveryBlocked: !isAllowed });
  }

  setAway(id: string, isAway: boolean): void {
    this.records.update(id, { isAway });
  }

  setStatus(id: string, status: SellerStatus, statusReason?: string): void {
    if (id !== OWN_SELLER_ID) this.records.update(id, { status, statusReason });
  }
}
