import { computed, inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { addDays } from '@shared/utils/dates';
import { MEMBERSHIP_LEVELS } from '../data/membership-levels.data';
import { MembershipLevel } from '../models/membership-level.model';

const DAYS = 365;

/** Level of a shopper, worked out from delivered orders. It is free and nobody has to join. */
@Injectable({ providedIn: 'root' })
export class MembershipService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly records = inject(LocalCollectionService).open<MembershipLevel>(
    'membership-levels',
    MEMBERSHIP_LEVELS,
  );

  /** Lowest first. */
  readonly levels = computed(() => [...this.records.all()].sort((a, b) => a.from - b.from));

  /** Paid for products that were delivered and kept in the last 12 months. */
  spent(customerId: string, now = new Date()): number {
    const from = addDays(now.toISOString(), -DAYS);
    return this.order
      .ordersByCustomer(customerId)
      .filter((order) => {
        const deliveredOn = this.order.deliveredOn(order);
        return order.status === 'delivered' && !!deliveredOn && new Date(deliveredOn) >= from;
      })
      .reduce((sum, order) => {
        const request = this.returnRequest.requestByOrder(order.id);
        const isRefunded = request?.status === 'completed' && request.resolution === 'refund';
        const paid = order.lines.reduce((total, line) => total + this.order.paidFor(line), 0);
        return sum + paid - (isRefunded ? request.refundAmount : 0);
      }, 0);
  }

  levelOf(customerId: string): MembershipLevel {
    const spent = this.spent(customerId);
    return (
      this.levels()
        .filter(({ from }) => spent >= from)
        .at(-1) ?? this.levels()[0]
    );
  }

  nextLevel(customerId: string): MembershipLevel | undefined {
    const spent = this.spent(customerId);
    return this.levels().find(({ from }) => from > spent);
  }

  /** Points percent for a new order of this shopper. */
  rewardPercent(customerId: string): number {
    const { rewardPoints, rewardPercent } = this.settings();
    return rewardPoints ? rewardPercent + this.levelOf(customerId).extraPercent : 0;
  }

  change(id: string, changes: Partial<Pick<MembershipLevel, 'from' | 'extraPercent'>>): void {
    this.records.update(id, changes);
  }
}
