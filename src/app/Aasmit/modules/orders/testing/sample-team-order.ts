import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { OrderAnswer, TeamOrderAnswer, TeamReturnAnswer } from '../models/order-answer.model';
import { sampleOrder } from './sample-order';

const ring = SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!;

/** An order as the API sends it: two rings at ₹699, ₹98 off. Total ₹1,300. */
export function sampleOrderAnswer(changes: Partial<OrderAnswer> = {}): OrderAnswer {
  return {
    orderNumber: '10000001',
    checkoutId: 7,
    store: { slug: 'aasmit', storeName: 'Aasmit' },
    status: 'placed',
    address: sampleOrder().address,
    lines: [
      {
        orderLineId: 1,
        productVariantId: 101,
        productSlug: ring.id,
        name: ring.name,
        color: ring.variants[0].color,
        size: null,
        imageUrl: null,
        artwork: ring.artwork,
        price: 699,
        quantity: 2,
        discount: 98,
      },
    ],
    amounts: {
      subtotal: 1398,
      offerDiscount: 0,
      couponDiscount: 98,
      pointsDiscount: 0,
      onlineDiscount: 0,
      shipping: 0,
      giftFee: 0,
      cashFee: 0,
      walletUsed: 0,
      total: 1300,
    },
    couponCode: null,
    isGift: false,
    giftMessage: '',
    deliveryNote: '',
    paymentMethod: 'cash-on-delivery',
    onlinePayment: null,
    collectedAs: null,
    courierName: null,
    trackingNumber: null,
    expectedOn: '2026-12-28',
    deliveryTime: '',
    placedAt: '2026-12-23T10:00:00Z',
    events: [{ status: 'placed', note: '', createdAt: '2026-12-23T10:00:00Z' }],
    deliveryTries: [],
    return: null,
    canCancel: true,
    ...changes,
  };
}

export function sampleTeamOrder(
  order: Partial<OrderAnswer> = {},
  changes: Partial<TeamOrderAnswer> = {},
): TeamOrderAnswer {
  return {
    order: sampleOrderAnswer(order),
    nextStatus: 'confirmed',
    toCollect: 1300,
    packBy: '2026-12-25T10:00:00Z',
    pickupAddress: '12 Store Road, Pune',
    isLate: false,
    ...changes,
  };
}

export function sampleTeamReturn(changes: Partial<TeamReturnAnswer> = {}): TeamReturnAnswer {
  return {
    return: {
      returnRequestId: 5,
      reason: 'Damaged',
      note: '',
      resolution: 'refund',
      refundAmount: 1300,
      status: 'requested',
      statusReason: '',
      requestedAt: '2026-12-26T10:00:00Z',
      changedAt: '2026-12-26T10:00:00Z',
      lines: [
        {
          returnLineId: 9,
          orderLineId: 1,
          name: ring.name,
          color: ring.variants[0].color,
          size: null,
          quantity: 2,
          newProductVariantId: null,
          newOption: null,
        },
      ],
    },
    orderNumber: '10000001',
    store: { slug: 'aasmit', storeName: 'Aasmit' },
    address: sampleOrder().address,
    nextStatuses: ['approved', 'rejected'],
    ...changes,
  };
}
