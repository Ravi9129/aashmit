import { computed, inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { Product } from '@shared/models/product.model';
import { TEST_ORDERS, TestOrder } from '../data/test-orders.data';
import {
  Order,
  ORDER_STEPS,
  OrderEvent,
  OrderStatusId,
  PostalAddress,
} from '../models/order.model';
import { OrderService } from './order.service';
import { ReturnRequestService } from './return-request.service';
import { pictureOf } from '@shared/utils/product-variants';

const TEST_ADDRESS: PostalAddress = {
  fullName: 'Sample shopper',
  phone: '9000000000',
  line1: '1 Test Road',
  line2: '',
  city: 'Pune',
  state: 'Maharashtra',
  pinCode: '411001',
};

/** Adds sample orders for trying every payment flow. Remove before going live. */
@Injectable({ providedIn: 'root' })
export class TestOrderService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly listed = inject(ListedProductService);
  private readonly settings = inject(MarketplaceSettingsService);

  readonly isAdded = computed(() => !!this.order.orderById(TEST_ORDERS[0].id));

  add(): void {
    if (this.isAdded()) return;
    for (const item of TEST_ORDERS) {
      const product = this.listed.productById(item.productId);
      if (!product) continue;
      const order = this.toOrder(item, product);
      this.order.place(order);
      if (item.isReturned) this.returnAll(order);
    }
  }

  private toOrder(item: TestOrder, product: Product): Order {
    const events = this.events(item);
    const [variant] = product.variants;
    return {
      id: item.id,
      checkoutId: `CHK-${item.id}`,
      customerId: 'sample-shopper',
      sellerId: item.sellerId,
      address: TEST_ADDRESS,
      lines: [
        {
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          color: variant.color,
          size: variant.size,
          ...pictureOf(product, variant.color),
          price: product.price,
          quantity: 1,
          discount: 0,
          commissionPercent: this.settings.commissionPercent(product.categorySlug),
        },
      ],
      shipping: 0,
      sellerFee: this.settings.settings().sellerOrderFee,
      ...(item.isOnline
        ? {
            paymentMethod: 'online',
            onlinePayment: { kind: 'upi', reference: `PAID-${item.id}`, paidOn: events[0].on },
          }
        : { paymentMethod: 'cash-on-delivery' }),
      status: item.status,
      events,
      ...(events.some(({ status }) => status === 'shipped') && {
        shipment: { courierName: 'Sample Courier', trackingNumber: `TRK-${item.id}` },
      }),
    };
  }

  /** Steps one hour apart, the last one `daysAgo` days ago. */
  private events({ status, daysAgo }: TestOrder): OrderEvent[] {
    const steps: OrderStatusId[] =
      status === 'cancelled'
        ? ['placed', 'cancelled']
        : ORDER_STEPS.slice(0, ORDER_STEPS.indexOf(status) + 1);
    const last = Date.now() - daysAgo * 86_400_000;
    return steps.map((step, index) => ({
      status: step,
      on: new Date(last - (steps.length - 1 - index) * 3_600_000).toISOString(),
    }));
  }

  private returnAll(order: Order): void {
    this.returnRequest.request(order, {
      lines: order.lines.map(({ productId, variantId, name, color, size, quantity }) => ({
        productId,
        variantId,
        name,
        color,
        size,
        quantity,
      })),
      reason: 'Wrong size or fit',
      note: '',
      resolution: 'refund',
    });
    const id = this.returnRequest.requestByOrder(order.id)?.id;
    if (!id) return;
    this.returnRequest.setStatus(id, 'approved');
    this.returnRequest.setStatus(id, 'picked-up');
    this.returnRequest.setStatus(id, 'completed');
  }
}
