import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { DeliveryChoiceField } from '@modules/delivery/components/delivery-choice/delivery-choice';
import { DeliveryAreaService } from '@modules/delivery/services/delivery-area.service';
import { CartService } from '@modules/products/bag/services/cart.service';
import { OnlinePaymentWindow } from '@modules/payments/components/online-payment/online-payment';
import { PaymentRequest } from '@modules/payments/models/payment.model';
import { PointsOption } from '@modules/rewards/components/points-option/points-option';
import { WalletOption } from '@modules/wallet/components/wallet-option/wallet-option';
import { addDays } from '@shared/utils/dates';
import { createId } from '@shared/utils/create-id';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '@users/core/services/session.service';
import { SavedAddress } from '@users/models/customer.model';
import { CustomerService } from '@users/services/customer.service';
import { OnlinePayment, PaymentMethodId } from '../../models/order.model';
import { CheckoutService } from '../../services/checkout.service';
import { DeliveryNote } from '../delivery-note/delivery-note';
import { PriceSummary } from '../price-summary/price-summary';
import { CheckoutItems } from './sections/checkout-items/checkout-items';
import { CouponForm } from './sections/coupon-form/coupon-form';
import { CouponList } from './sections/coupon-list/coupon-list';
import { DeliveryAddress } from './sections/delivery-address/delivery-address';
import { GiftOption } from './sections/gift-option/gift-option';
import { PaymentMethod } from './sections/payment-method/payment-method';

/** Address, payment and summary. The bag becomes orders here. */

@Component({
  selector: 'app-checkout-page',
  imports: [
    CheckoutItems,
    CouponForm,
    CouponList,
    DatePipe,
    DeliveryAddress,
    DeliveryChoiceField,
    DeliveryNote,
    EmptyState,
    GiftOption,
    OnlinePaymentWindow,
    PageHeader,
    PaymentMethod,
    PointsOption,
    PriceSummary,
    RouterLink,
    WalletOption,
  ],
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.css',
})
export class CheckoutPage {
  private readonly checkout = inject(CheckoutService);
  private readonly customer = inject(CustomerService);
  private readonly router = inject(Router);
  protected readonly cart = inject(CartService);
  protected readonly customerId = inject(SessionService).customerId;

  protected readonly address = signal<SavedAddress | null>(null);
  protected readonly isAddressMissing = signal(false);
  protected readonly totals = this.checkout.totals;
  protected readonly couponCheck = this.checkout.couponCheck;
  protected readonly rejectedCoupon = this.checkout.rejectedCoupon;
  protected readonly problem = this.checkout.problem;
  protected readonly method = this.checkout.paymentMethod;
  protected readonly onlineDiscount = this.checkout.onlineDiscount;
  protected readonly cashProblem = this.checkout.cashProblem;
  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly giftMessage = this.checkout.giftMessage;
  protected readonly pointBalance = this.checkout.pointBalance;
  protected readonly walletBalance = this.checkout.walletBalance;
  protected readonly isPaidByWallet = this.checkout.isPaidByWallet;
  protected readonly deliveryNote = this.checkout.deliveryNote;
  protected readonly deliveryChoice = this.checkout.deliveryChoice;
  protected readonly usedCodes = this.checkout.usedCodes;
  private readonly deliveryArea = inject(DeliveryAreaService);
  protected readonly delivery = computed(() => {
    const address = this.address();
    return address && this.deliveryArea.check(address.pinCode);
  });
  protected readonly arrivesOn = computed(() => {
    const earliest = this.delivery()?.arrivesOn;
    return earliest && addDays(earliest.toISOString(), this.deliveryChoice().laterDays);
  });
  /** Set while the shopper pays online. */
  protected readonly paymentRequest = signal<PaymentRequest | null>(null);
  protected readonly paymentProblem = signal('');

  constructor() {
    this.address.set(this.customer.addresses(this.customerId())[0] ?? null);
  }

  protected chooseAddress(address: SavedAddress): void {
    this.address.set(address);
    this.isAddressMissing.set(false);
  }

  protected applyCoupon(code: string): void {
    this.checkout.applyCoupon(code);
  }

  protected changeGift(message: string | null): void {
    this.checkout.giftMessage.set(message);
  }

  protected usePoints(isUsing: boolean): void {
    this.checkout.isUsingPoints.set(isUsing);
  }

  protected useWallet(isUsing: boolean): void {
    this.checkout.isUsingWallet.set(isUsing);
  }

  protected choosePayment(method: PaymentMethodId): void {
    this.checkout.choosePayment(method);
    this.paymentProblem.set('');
  }

  protected placeOrder(): void {
    const address = this.address();
    this.isAddressMissing.set(!address);
    this.paymentProblem.set('');
    if (!address || !this.delivery()?.arrivesOn) return;
    if (this.isPaidByWallet()) {
      const paidOn = new Date().toISOString();
      this.finish({ kind: 'wallet', reference: createId('WAL'), paidOn });
    } else if (this.method() === 'online') {
      this.paymentRequest.set({
        amount: this.totals().total,
        description: `Products in this order: ${this.cart.count()}`,
        customer: { name: address.fullName, phone: address.phone },
      });
    } else this.finish();
  }

  protected paymentFailed(reason: string): void {
    this.paymentRequest.set(null);
    this.paymentProblem.set(reason);
  }

  protected finish(payment?: OnlinePayment): void {
    this.paymentRequest.set(null);
    const saved = this.address();
    if (!saved) return;
    const { id: _id, customerId, ...address } = saved;
    const checkoutId = this.checkout.placeOrders(customerId, address, payment);
    if (checkoutId) void this.router.navigate(['/order-placed', checkoutId]);
  }
}
