import { inject, Injectable } from '@angular/core';
import { OrderService } from '@modules/orders/services/order.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { addDays } from '@shared/utils/dates';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { StockNeed } from '../models/stock-need.model';

const SALES_DAYS = 30;
/** Stock should last this long. */
const TARGET_DAYS = 45;
/** Smallest stock to keep of an option that did not sell yet. */
const MINIMUM = 5;

/** Works out from the sales what our own store should order again. */
@Injectable({ providedIn: 'root' })
export class StockPlanningService {
  private readonly listed = inject(ListedProductService);
  private readonly order = inject(OrderService);
  private readonly purchaseOrder = inject(PurchaseOrderService);

  /** The option that runs out first comes first. */
  needs(now = new Date()): StockNeed[] {
    return this.listed
      .productsBySeller(OWN_SELLER_ID)
      .flatMap((product) =>
        product.variants.map((variant): StockNeed => {
          const sold = this.sold(product.id, variant.id, now);
          const onTheWay = this.onTheWay(product.id, variant.id);
          const target = Math.max(Math.ceil((sold / SALES_DAYS) * TARGET_DAYS), MINIMUM);
          return {
            product,
            variant,
            sold,
            onTheWay,
            daysLeft: sold ? Math.floor((variant.stock * SALES_DAYS) / sold) : undefined,
            suggested: Math.max(target - variant.stock - onTheWay, 0),
          };
        }),
      )
      .filter(({ suggested }) => suggested > 0)
      .sort(
        (a, b) =>
          (a.daysLeft ?? Infinity) - (b.daysLeft ?? Infinity) || a.variant.stock - b.variant.stock,
      );
  }

  private sold(productId: string, variantId: string, now: Date): number {
    const from = addDays(now.toISOString(), -SALES_DAYS).toISOString();
    return this.order
      .orders()
      .filter((order) => order.status !== 'cancelled' && this.order.placedOn(order) >= from)
      .flatMap(({ lines }) => lines)
      .filter((line) => line.productId === productId && line.variantId === variantId)
      .reduce((sum, { quantity }) => sum + quantity, 0);
  }

  private onTheWay(productId: string, variantId: string): number {
    return this.purchaseOrder
      .purchaseOrders()
      .filter(
        (order) =>
          order.productId === productId &&
          order.variantId === variantId &&
          ['sent', 'accepted', 'dispatched'].includes(order.status),
      )
      .reduce((sum, { quantity }) => sum + quantity, 0);
  }
}
