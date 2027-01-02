import { CustomerOrder } from '../models/customer-order.model';
import {
  AmountsAnswer,
  CustomerOrderAnswer,
  OrderAnswer,
  ReturnAnswer,
  TeamOrderAnswer,
  TeamReturnAnswer,
} from '../models/order-answer.model';
import { Order, OrderTotals } from '../models/order.model';
import { ReturnRequest } from '../models/return-request.model';
import { TeamOrder } from '../models/team-order.model';
import { TeamReturn } from '../models/team-return.model';

export const toTotals = ({ couponDiscount, ...amounts }: AmountsAnswer): OrderTotals => ({
  ...amounts,
  discount: couponDiscount,
  value: amounts.total + amounts.walletUsed,
});

/** Changes an order of the API into the one that the pages use. */
export function toOrder(answer: OrderAnswer): Order {
  const { amounts, courierName, trackingNumber, onlinePayment, placedAt } = answer;
  return {
    id: answer.orderNumber,
    checkoutId: `${answer.checkoutId}`,
    customerId: '',
    sellerId: answer.store.slug,
    storeName: answer.store.storeName,
    address: answer.address,
    lines: answer.lines.map((line) => ({
      id: line.orderLineId,
      productId: line.productSlug,
      variantId: `${line.productVariantId}`,
      name: line.name,
      color: line.color,
      size: line.size ?? undefined,
      artwork: line.artwork,
      imageUrl: line.imageUrl ?? undefined,
      price: line.price,
      quantity: line.quantity,
      discount: line.discount,
    })),
    totals: toTotals(amounts),
    shipping: amounts.shipping,
    couponCode: answer.couponCode ?? undefined,
    ...(answer.isGift && { gift: { message: answer.giftMessage, fee: amounts.giftFee } }),
    deliveryNote: answer.deliveryNote,
    expectedBy: answer.expectedOn,
    deliveryTime: answer.deliveryTime,
    paymentMethod: answer.paymentMethod,
    ...(onlinePayment && { onlinePayment: { ...onlinePayment, paidOn: placedAt } }),
    collectedAs: answer.collectedAs ?? undefined,
    status: answer.status,
    events: answer.events.map(({ status, note, createdAt }) => ({ status, note, on: createdAt })),
    failedDeliveries: answer.deliveryTries.map(({ reason, createdAt }) => ({
      reason,
      on: createdAt,
    })),
    ...(courierName && { shipment: { courierName, trackingNumber: trackingNumber ?? '' } }),
  };
}

export function toReturnRequest(
  answer: ReturnAnswer,
  order: Pick<Order, 'id' | 'customerId' | 'sellerId' | 'lines'>,
): ReturnRequest {
  return {
    id: `${answer.returnRequestId}`,
    orderId: order.id,
    customerId: order.customerId,
    sellerId: order.sellerId,
    lines: answer.lines.map((line) => {
      const bought = order.lines.find(({ id }) => id === line.orderLineId);
      return {
        id: line.returnLineId,
        productId: bought?.productId ?? '',
        variantId: bought?.variantId ?? '',
        name: line.name,
        color: line.color,
        size: line.size ?? undefined,
        quantity: line.quantity,
        ...(line.newProductVariantId && {
          exchange: { variantId: `${line.newProductVariantId}`, option: line.newOption ?? '' },
        }),
      };
    }),
    reason: answer.reason,
    note: answer.note,
    resolution: answer.resolution,
    refundAmount: answer.refundAmount,
    status: answer.status,
    statusOn: answer.changedAt,
    statusReason: answer.statusReason,
    requestedOn: answer.requestedAt,
  };
}

export function toTeamOrder({ order, nextStatus, ...rest }: TeamOrderAnswer): TeamOrder {
  return {
    ...rest,
    order: toOrder(order),
    nextStatus: nextStatus ?? undefined,
    canCancel: order.canCancel,
  };
}

export function toTeamReturn(answer: TeamReturnAnswer): TeamReturn {
  const { orderNumber, store, address, nextStatuses } = answer;
  const order = { id: orderNumber, customerId: '', sellerId: store.slug, lines: [] };
  return {
    request: toReturnRequest(answer.return, order),
    storeName: store.storeName,
    address,
    nextStatuses,
  };
}

export function toCustomerOrder(answer: CustomerOrderAnswer): CustomerOrder {
  const order = toOrder(answer.order);
  return {
    ...order,
    deliveryCode: answer.deliveryCode ?? undefined,
    canCancel: answer.order.canCancel,
    canChangeDelivery: answer.canChangeDelivery,
    canReturn: answer.canReturn,
    returnableUntil: answer.returnableUntil ?? undefined,
    ...(answer.order.return && { request: toReturnRequest(answer.order.return, order) }),
  };
}
