import { inject, Injectable } from '@angular/core';
import { CartItem } from '@modules/products/bag/models/cart-item.model';
import { OrderService } from './order.service';

const FIRST_NUMBER = 10_000_001;
const ORDER_ID = /^AA-[A-Z]-(\d{8,})$/;

/**
 * Order numbers such as AA-C-10000001: our mark, the first letter of the product category
 * (C for clothing, J for jewellery) and a running number. The backend must take this over,
 * because a browser only knows its own orders.
 */
@Injectable({ providedIn: 'root' })
export class OrderNumberService {
  private readonly order = inject(OrderService);

  /** The number after the highest one in use. */
  next(): number {
    const used = this.order.orders().map(({ id }) => Number(ORDER_ID.exec(id)?.[1] ?? 0));
    return Math.max(FIRST_NUMBER - 1, ...used) + 1;
  }

  /** With products of several categories, the one with the highest amount gives the letter. */
  orderId(number: number, items: readonly CartItem[]): string {
    const amounts = new Map<string, number>();
    for (const { product, quantity } of items) {
      const amount = amounts.get(product.department) ?? 0;
      amounts.set(product.department, amount + product.price * quantity);
    }
    const [main] = [...amounts].sort(([, a], [, b]) => b - a);
    const letter = main?.[0].match(/[a-z]/i)?.[0].toUpperCase() ?? 'X';
    return `AA-${letter}-${number}`;
  }
}
