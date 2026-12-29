import { inject, Injectable } from '@angular/core';
import { Order, OrderLine } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { NamedAmount, SalesReport } from '../models/report.model';

const dayOf = (date: Date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-');

/** Adds up orders for the master team and for sellers. Cancelled orders are not sales. */
@Injectable({ providedIn: 'root' })
export class SalesReportService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly listed = inject(ListedProductService);
  /** Also those that are off now, because they had sales before. */
  private readonly categories = inject(CategoryService).allCategories;

  /** Orders placed in the last days, today included. */
  report(orders: readonly Order[], days: number, now = new Date()): SalesReport {
    const dates = Array.from({ length: days }, (_, index) => {
      const date = new Date(now);
      date.setDate(date.getDate() - (days - 1 - index));
      return dayOf(date);
    });
    const included = orders.filter((order) => dates.includes(this.dayPlaced(order)));
    const sold = included.filter(({ status }) => status !== 'cancelled');
    const value = (order: Order) => this.order.totals(order).value;
    const sales = sold.reduce((sum, order) => sum + value(order), 0);
    const lines = sold.flatMap((order) => order.lines);

    return {
      sales,
      orders: sold.length,
      averageOrder: sold.length ? Math.round(sales / sold.length) : 0,
      cancelled: included.length - sold.length,
      returned: included.filter(({ id }) => this.isReturned(id)).length,
      days: dates.map((day) => {
        const ofDay = sold.filter((order) => this.dayPlaced(order) === day);
        return {
          day,
          amount: ofDay.reduce((sum, order) => sum + value(order), 0),
          orders: ofDay.length,
        };
      }),
      products: this.group(
        lines,
        ({ name }) => name,
        this.lineAmount,
        ({ quantity }) => quantity,
      ),
      categories: this.group(
        lines,
        ({ productId }) => this.categoryName(productId),
        this.lineAmount,
        ({ quantity }) => quantity,
      ),
      payments: this.group(
        sold,
        ({ paymentMethod }) => (paymentMethod === 'online' ? 'Online' : 'Cash on delivery'),
        value,
        () => 1,
      ),
    };
  }

  isReturned(orderId: string): boolean {
    const request = this.returnRequest.requestByOrder(orderId);
    return !!request && request.status !== 'rejected';
  }

  private dayPlaced(order: Order): string {
    return dayOf(new Date(this.order.placedOn(order)));
  }

  private categoryName(productId: string): string {
    const slug = this.listed.productById(productId)?.categorySlug;
    return this.categories().find((category) => category.slug === slug)?.label ?? 'Other';
  }

  private lineAmount(line: OrderLine): number {
    return line.price * line.quantity - line.discount;
  }

  /** Biggest amount first. */
  private group<T>(
    items: readonly T[],
    nameOf: (item: T) => string,
    amountOf: (item: T) => number,
    countOf: (item: T) => number,
  ): NamedAmount[] {
    const groups = new Map<string, NamedAmount>();
    for (const item of items) {
      const name = nameOf(item);
      const group = groups.get(name) ?? { name, amount: 0, count: 0 };
      group.amount += amountOf(item);
      group.count += countOf(item);
      groups.set(name, group);
    }
    return [...groups.values()].sort((a, b) => b.amount - a.amount);
  }
}
