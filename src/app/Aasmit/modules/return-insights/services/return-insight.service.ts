import { inject, Injectable } from '@angular/core';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { RETURN_ADVICE } from '../data/return-advice.data';

export interface ReturnInsight {
  productId: string;
  name: string;
  delivered: number;
  returned: number;
  /** Part of the delivered pieces that came back. */
  percent: number;
  /** The most common reason. */
  reason: string;
  advice: string;
}

/** Which products come back, and why. Returns that were not accepted do not count. */
@Injectable({ providedIn: 'root' })
export class ReturnInsightService {
  private readonly teamOrder = inject(TeamOrderService);

  /** The most returned pieces first. */
  insights(scope: TeamScope): ReturnInsight[] {
    const delivered = new Map<string, number>();
    for (const { status, lines } of this.teamOrder.orders(scope)) {
      if (status !== 'delivered') continue;
      for (const { productId, quantity } of lines) {
        delivered.set(productId, (delivered.get(productId) ?? 0) + quantity);
      }
    }
    const products = new Map<
      string,
      { name: string; returned: number; reasons: Map<string, number> }
    >();
    for (const { status, lines, reason } of this.teamOrder.returns(scope)) {
      if (status === 'rejected') continue;
      for (const { productId, name, quantity } of lines) {
        const item = products.get(productId) ?? { name, returned: 0, reasons: new Map() };
        item.returned += quantity;
        item.reasons.set(reason, (item.reasons.get(reason) ?? 0) + quantity);
        products.set(productId, item);
      }
    }
    return [...products]
      .map(([productId, { name, returned, reasons }]) => {
        const [reason] = [...reasons].sort((a, b) => b[1] - a[1])[0];
        const sold = delivered.get(productId) ?? 0;
        return {
          productId,
          name,
          delivered: sold,
          returned,
          percent: sold ? Math.min(Math.round((returned / sold) * 100), 100) : 0,
          reason,
          advice: RETURN_ADVICE[reason as keyof typeof RETURN_ADVICE] ?? '',
        };
      })
      .sort((a, b) => b.returned - a.returned);
  }
}
