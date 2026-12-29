import { computed, inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { TestUserService } from '@users/core/services/test-user.service';
import { Referral, ReferralReward } from '../models/referral.model';
import { inviteCode } from '../utils/invite-code';

/**
 * Refer a friend. Both get the amount in the wallet when the first order of the friend can no
 * longer be returned, so nobody earns it with an order that is sent back.
 */
@Injectable({ providedIn: 'root' })
export class ReferralService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly testUser = inject(TestUserService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly records = inject(LocalCollectionService).open<Referral>('referrals', []);

  /** 0 when the programme is switched off. */
  readonly amount = computed(() => this.settings().referralAmount);

  isValidCode(code: string): boolean {
    return !!this.referrerOf(code);
  }

  /** Called once, when the friend creates the account. */
  join(friendId: string, friendName: string, code: string): void {
    const referrer = this.referrerOf(code);
    if (!referrer || !this.amount() || this.records.find(friendId)) return;
    this.records.save({
      id: friendId,
      friendName,
      referrerId: referrer.accountId,
      amount: this.amount(),
      joinedOn: new Date().toISOString(),
    });
  }

  /** What this shopper gets for friends, and for joining with a code. */
  rewards(customerId: string, now = new Date()): ReferralReward[] {
    return this.records
      .all()
      .filter(({ id, referrerId }) => id === customerId || referrerId === customerId)
      .map(({ id, friendName, amount }) => ({
        id,
        label: id === customerId ? 'You joined with an invite' : `${friendName} joined`,
        amount,
        readyOn: this.readyOn(id, now),
      }));
  }

  private referrerOf(code: string) {
    const wanted = code.trim().toUpperCase();
    return this.testUser
      .users()
      .find(({ role, accountId }) => role === 'customer' && inviteCode(accountId) === wanted);
  }

  /** The day the first kept order of the friend passed its return days. */
  private readyOn(friendId: string, now: Date): string | undefined {
    return this.order
      .ordersByCustomer(friendId)
      .flatMap((order) => {
        const until = this.returnRequest.returnableUntil(order);
        const isReturned = !!this.returnRequest.requestByOrder(order.id);
        return until && now > until && !isReturned ? [until.toISOString()] : [];
      })
      .sort()[0];
  }
}
