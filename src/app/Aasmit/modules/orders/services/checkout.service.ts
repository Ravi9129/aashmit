import {
  computed,
  effect,
  inject,
  Injectable,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { DeliveryChoice } from '@modules/delivery/models/delivery-choice.model';
import { CustomerBagService } from '@modules/products/bag/services/customer-bag.service';
import { CheckoutQuote, PlacedCheckout } from '../models/checkout.model';
import { OrderTotals, PaymentMethodId } from '../models/order.model';
import { toTotals } from '../utils/to-order';

const PATH = '/customer/checkout';
const ANY_TIME: DeliveryChoice = { laterDays: 0, deliveryTimeId: null };
const NO_TOTALS: OrderTotals = {
  subtotal: 0,
  discount: 0,
  offerDiscount: 0,
  onlineDiscount: 0,
  pointsDiscount: 0,
  shipping: 0,
  giftFee: 0,
  cashFee: 0,
  walletUsed: 0,
  total: 0,
  value: 0,
};

/** The choices of the shopper at checkout. The API answers every choice with new amounts. */
@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private readonly api = inject(ApiClient);
  private readonly bag = inject(CustomerBagService).bag;

  readonly customerAddressId = signal<number | null>(null);
  readonly couponCode = signal('');
  /** Message for the gift card, or null when it is not a gift. */
  readonly giftMessage = signal<string | null>(null);
  /** A few words for the courier. */
  readonly deliveryNote = signal('');
  readonly deliveryChoice = signal<DeliveryChoice>(ANY_TIME);
  readonly isUsingWallet = signal(false);
  readonly isUsingPoints = signal(false);
  readonly paymentMethod = signal<PaymentMethodId>('cash-on-delivery');
  private readonly isGift = computed(() => this.giftMessage() !== null);

  /** Without the texts, so typing them does not ask for new amounts. */
  private readonly choices = computed(() => ({
    customerAddressId: this.customerAddressId(),
    couponCode: this.couponCode() || null,
    isUsingPoints: this.isUsingPoints(),
    isUsingWallet: this.isUsingWallet(),
    isGift: this.isGift(),
    ...this.deliveryChoice(),
    paymentMethod: this.paymentMethod(),
  }));
  private readonly answer = this.api.load<CheckoutQuote, CheckoutQuote | null>(
    () =>
      this.bag.value().lines.length ? { path: `${PATH}/quote`, body: this.choices() } : undefined,
    null,
  );
  /** The last amounts stay on the page until the new ones are there. */
  readonly quote = linkedSignal<CheckoutQuote | null, CheckoutQuote | null>({
    source: this.answer.value,
    computation: (now, before) => now ?? before?.value ?? null,
  });
  readonly isCounting = this.answer.isLoading;
  readonly loadProblem = this.answer.problem;
  readonly totals = computed(() => {
    const quote = this.quote();
    return quote ? toTotals(quote.amounts) : NO_TOTALS;
  });

  constructor() {
    // The other way to pay, when the chosen one is not possible for this bag.
    effect(() => {
      const quote = this.answer.value();
      if (!quote) return;
      const { cashProblem, onlineProblem } = quote;
      const method = untracked(this.paymentMethod);
      if (method === 'cash-on-delivery' && cashProblem && !onlineProblem) {
        this.paymentMethod.set('online');
      }
      if (method === 'online' && onlineProblem && !cashProblem && !quote.isPaidByWallet) {
        this.paymentMethod.set('cash-on-delivery');
      }
    });
  }

  /** Fails when the amounts changed meanwhile, so nobody pays more than the page showed. */
  place(): Promise<PlacedCheckout> {
    return this.api.send(
      this.api.post<PlacedCheckout>(PATH, {
        ...this.choices(),
        giftMessage: this.giftMessage()?.trim() ?? '',
        deliveryNote: this.deliveryNote().trim(),
        expectedTotal: this.totals().total,
      }),
    );
  }

  /** After a payment that did not work. The products go back in stock, the bag stays. */
  async cancel(checkoutId: number): Promise<void> {
    await this.api.send(this.api.post(`${PATH}/${checkoutId}/cancel`));
  }

  countAgain(): void {
    this.answer.reload();
  }

  /** Forgets every choice after the order. */
  reset(): void {
    this.couponCode.set('');
    this.giftMessage.set(null);
    this.isUsingPoints.set(false);
    this.isUsingWallet.set(false);
    this.deliveryNote.set('');
    this.deliveryChoice.set(ANY_TIME);
    this.quote.set(null);
  }
}
