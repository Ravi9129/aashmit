import { inject, Injectable } from '@angular/core';
import { OrderService } from '@modules/orders/services/order.service';
import { Product } from '@shared/models/product.model';
import { totalStock } from '@shared/utils/product-variants';
import { CatalogService } from './catalog.service';

/** Products that belong with another one: from real orders first, then from other categories. */
@Injectable({ providedIn: 'root' })
export class BoughtTogetherService {
  private readonly order = inject(OrderService);
  private readonly catalog = inject(CatalogService);

  productsFor(product: Product, count = 3): Product[] {
    const ordered = this.orderedWith(product.id);
    const others = this.catalog
      .products()
      .filter(({ id, categorySlug }) => id !== product.id && categorySlug !== product.categorySlug);
    // One product of each category gives a mixed outfit.
    const oneOfEach = others.filter(
      ({ categorySlug }, index) =>
        others.findIndex((other) => other.categorySlug === categorySlug) === index,
    );
    const otherDepartmentsFirst = [
      ...oneOfEach.filter(({ department }) => department !== product.department),
      ...oneOfEach.filter(({ department }) => department === product.department),
    ];
    return [...new Set([...ordered, ...otherDepartmentsFirst])].filter(totalStock).slice(0, count);
  }

  private orderedWith(productId: string): Product[] {
    const orders = this.order.orders().filter(({ status }) => status !== 'cancelled');
    const checkoutIds = new Set(
      orders
        .filter(({ lines }) => lines.some((line) => line.productId === productId))
        .map(({ checkoutId }) => checkoutId),
    );
    const counts = new Map<string, number>();
    for (const { checkoutId, lines } of orders) {
      if (!checkoutIds.has(checkoutId)) continue;
      for (const line of lines) {
        if (line.productId !== productId) {
          counts.set(line.productId, (counts.get(line.productId) ?? 0) + 1);
        }
      }
    }
    const ids = [...counts].sort((a, b) => b[1] - a[1]).map(([id]) => id);
    return this.catalog.productsByIds(ids);
  }
}
