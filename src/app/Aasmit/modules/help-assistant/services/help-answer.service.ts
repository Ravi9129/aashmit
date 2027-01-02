import { inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { PinCodeService } from '@modules/delivery/services/pin-code.service';
import { ORDER_STATUS_LABELS } from '@modules/orders/data/order-status.data';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { rupees } from '@shared/utils/rupees';
import { SessionService } from '@users/core/services/session.service';
import { HELP_TOPICS } from '../data/help-topics.data';
import { HelpAnswer, HelpTopicId } from '../models/help-answer.model';

const MAX_ORDERS = 3;

/** Answers from the shopper's own orders and the current store rules. It never guesses. */
@Injectable({ providedIn: 'root' })
export class HelpAnswerService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly pin = inject(PinCodeService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly customerId = inject(SessionService).customerId;

  /** The topic of a typed question, or undefined. */
  topicOf(question: string): HelpTopicId | undefined {
    const text = question.toLowerCase();
    return HELP_TOPICS.find(({ words }) => words.some((word) => text.includes(word)))?.id;
  }

  answer(topic: HelpTopicId | undefined): HelpAnswer {
    switch (topic) {
      case 'track':
        return this.track();
      case 'cancel':
        return this.ofOrders(
          this.orders().filter((order) => this.order.canCancel(order)),
          'You can cancel until the courier has the parcel, and change the address until it is packed. Open the order:',
          'No order can be cancelled or changed now. After delivery, use a return.',
        );
      case 'return':
        return this.ofOrders(
          this.orders().filter((order) => this.returnRequest.canRequest(order)),
          'These orders can be returned or exchanged. Open one and choose Return or exchange:',
          `You can return within ${this.settings().returnWindowDays} days of delivery. None of your orders can be returned now.`,
        );
      case 'refund':
        return {
          text: 'A refund starts when the cancelled or returned product is checked. See each one here.',
          links: [{ label: 'Payments and refunds', path: '/payments' }],
        };
      case 'receipt':
        return this.receipt();
      case 'delivery':
        return this.delivery();
      case 'payment':
        return this.payment();
      case 'size':
        return {
          text: 'Open a product and choose Find my size. Between two sizes, take the larger one for a relaxed fit.',
          links: [{ label: 'See all products', path: '/products' }],
        };
      case 'offers':
        return {
          text: 'Every coupon and offer that works today is on one page.',
          links: [{ label: 'Offers and coupons', path: '/offers' }],
        };
      case 'person':
        return this.person('Write to our team. You find the answer in the same place.');
      default:
        return this.person('I do not know that. Choose a question below, or write to our team.');
    }
  }

  private orders(): Order[] {
    return this.customerId() ? this.order.ordersByCustomer(this.customerId()) : [];
  }

  private track(): HelpAnswer {
    if (!this.customerId()) {
      return {
        text: 'You can track with the order number and mobile number, without signing in.',
        links: [
          { label: 'Track your order', path: '/track-order' },
          { label: 'Sign in', path: '/sign-in' },
        ],
      };
    }
    return this.ofOrders(
      this.orders().filter(({ status }) => status !== 'delivered' && status !== 'cancelled'),
      'These orders are on the way:',
      'You have no order on the way.',
    );
  }

  private receipt(): HelpAnswer {
    const answer = this.ofOrders(
      this.orders().filter(({ status }) => status !== 'cancelled'),
      'Open a receipt to print it or save it as PDF:',
      'You have no order with a receipt yet.',
    );
    const links = answer.links.map((link) =>
      link.path.startsWith('/orders/') ? { ...link, path: `${link.path}/receipt` } : link,
    );
    return { ...answer, links };
  }

  private ofOrders(orders: Order[], some: string, none: string): HelpAnswer {
    if (!this.customerId()) {
      return {
        text: 'Sign in first, so I can see your orders.',
        links: [{ label: 'Sign in', path: '/sign-in' }],
      };
    }
    return {
      text: orders.length ? some : none,
      links: orders.length
        ? orders.slice(0, MAX_ORDERS).map((order) => ({
            label: `${order.lines[0].name}: ${ORDER_STATUS_LABELS[order.status].label}`,
            path: `/orders/${order.id}`,
          }))
        : [{ label: 'Your orders', path: '/orders' }],
    };
  }

  private delivery(): HelpAnswer {
    const { freeShippingAbove, shippingFee } = this.settings();
    const day = this.pin.arrivesOn()?.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    const when = day
      ? `Ordered now, it reaches ${this.pin.pinCode()} by ${day}.`
      : 'Set your PIN code at the top of the page to see the day.';
    return {
      text: `${when} Delivery is free above ${rupees(freeShippingAbove)}, otherwise ${rupees(shippingFee)}.`,
      links: [{ label: 'More about shipping', path: '/faq', fragment: 'shipping' }],
    };
  }

  private payment(): HelpAnswer {
    const { cashOnDelivery, onlinePayment } = this.settings();
    const ways = [
      onlinePayment && 'online by UPI, card or net banking',
      cashOnDelivery && 'on delivery in cash or by UPI, for most products',
      'from your wallet',
    ].filter(Boolean);
    return {
      text: `You can pay ${ways.join('; ')}.`,
      links: [{ label: 'Your wallet', path: '/wallet' }],
    };
  }

  private person(text: string): HelpAnswer {
    return {
      text,
      links: [
        { label: 'Write to support', path: '/support' },
        { label: 'Other ways to contact us', path: '/contact' },
      ],
    };
  }
}
