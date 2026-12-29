import { inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { PACKING_DAYS } from '@modules/packing/data/packing-days.data';
import { PackingService } from '@modules/packing/services/packing.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { SalesReportService } from '@modules/reports/services/sales-report.service';
import { ReviewService } from '@modules/reviews/services/review.service';
import { LOWEST_GOOD_RATING, PERFORMANCE_LIMITS } from '../data/performance-limits.data';
import { SellerPerformance } from '../models/performance.model';
import { percent } from '../utils/percent';

/** How well a seller serves the shoppers. */
@Injectable({ providedIn: 'root' })
export class SellerPerformanceService {
  private readonly order = inject(OrderService);
  private readonly packing = inject(PackingService);
  private readonly salesReport = inject(SalesReportService);
  private readonly listed = inject(ListedProductService);
  private readonly review = inject(ReviewService);

  of(sellerId: string): SellerPerformance {
    const orders = this.order.ordersBySeller(sellerId);
    const share = (matches: (order: Order) => boolean) =>
      percent(orders.filter(matches).length, orders.length);
    const reviews = this.listed
      .productsBySeller(sellerId)
      .flatMap(({ id }) => this.review.reviewsFor(id));
    const stars = reviews.reduce((sum, { rating }) => sum + rating, 0);
    return {
      orders: orders.length,
      late: share((order) => this.packing.isLate(order)),
      cancelled: share(({ status }) => status === 'cancelled'),
      returned: share(({ id }) => this.salesReport.isReturned(id)),
      rating: reviews.length ? Math.round((stars / reviews.length) * 10) / 10 : 0,
      reviews: reviews.length,
    };
  }

  /** What the seller should do better. Empty when everything is fine. */
  advice({ late, cancelled, returned, rating }: SellerPerformance): string[] {
    const advice: string[] = [];
    if (late > PERFORMANCE_LIMITS.late) {
      advice.push(`Pack orders within ${PACKING_DAYS} days. Many are packed too late.`);
    }
    if (cancelled > PERFORMANCE_LIMITS.cancelled) {
      advice.push('Many orders are cancelled. Keep the stock numbers right.');
    }
    if (returned > PERFORMANCE_LIMITS.returned) {
      advice.push('Many orders come back. Check photos, description and sizes.');
    }
    if (rating && rating < LOWEST_GOOD_RATING) {
      advice.push('The reviews are low. Read them and answer the shoppers.');
    }
    return advice;
  }
}
