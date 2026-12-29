import { inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { totalStock } from '@shared/utils/product-variants';

/** From this discount a price may be a typing mistake. */
const BIG_DISCOUNT = 0.7;
/** From this many cancelled or returned orders a shopper is worth a look. */
const MANY_ORDERS = 3;

export interface StoreCheck {
  id: string;
  title: string;
  text: string;
  path: string;
}

/** Looks through products and orders for things the master team should see. */
@Injectable({ providedIn: 'root' })
export class StoreCheckService {
  private readonly category = inject(CategoryService);
  private readonly listed = inject(ListedProductService);
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);

  checks(): StoreCheck[] {
    return [...this.productChecks(), ...this.shopperChecks()];
  }

  private productChecks(): StoreCheck[] {
    const products = this.listed.products().filter(({ status }) => status === 'live');
    const names = new Map<string, number>();
    const key = (name: string) => name.trim().toLowerCase();
    products.forEach(({ name }) => names.set(key(name), (names.get(key(name)) ?? 0) + 1));
    const path = '/master/products';
    return products.flatMap((product) => {
      const { id, name, price, compareAtPrice } = product;
      const checks: StoreCheck[] = [];
      if (names.get(key(name))! > 1) {
        checks.push({
          id: `same-${id}`,
          title: `${name} is listed more than once`,
          text: 'Two products have the same name. One may be a copy.',
          path,
        });
      }
      if (compareAtPrice && 1 - price / compareAtPrice >= BIG_DISCOUNT) {
        checks.push({
          id: `price-${id}`,
          title: `${name} has a very big discount`,
          text: 'Check that the price is not a typing mistake.',
          path,
        });
      }
      if (!this.category.categoryBySlug(product.categorySlug)) {
        checks.push({
          id: `category-${id}`,
          title: `${name} is hidden`,
          text: 'Its category or department is off, so shoppers cannot find it.',
          path: '/master/categories',
        });
      }
      if (!totalStock(product)) {
        checks.push({
          id: `stock-${id}`,
          title: `${name} is sold out`,
          text: 'Shoppers still see it, but nobody can buy it.',
          path: '/master/stock-planning',
        });
      }
      return checks;
    });
  }

  private shopperChecks(): StoreCheck[] {
    const orders = new Map<string, Order[]>();
    this.order
      .orders()
      .filter(
        (order) => order.status === 'cancelled' || this.returnRequest.requestByOrder(order.id),
      )
      .forEach((order) =>
        orders.set(order.customerId, [...(orders.get(order.customerId) ?? []), order]),
      );
    return [...orders].flatMap(([customerId, list]) =>
      list.length >= MANY_ORDERS
        ? [
            {
              id: `shopper-${customerId}`,
              title: `${list[0].address.fullName} cancelled or returned ${list.length} orders`,
              text: 'Look at the orders before you decide anything. There may be a good reason.',
              path: `/master/customers/${customerId}`,
            },
          ]
        : [],
    );
  }
}
