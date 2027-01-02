import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { DeliveryChoiceField } from '@modules/delivery/components/delivery-choice/delivery-choice';
import { OnlinePaymentWindow } from '@modules/payments/components/online-payment/online-payment';
import { PaymentFailure, PaymentRequest } from '@modules/payments/models/payment.model';
import { CartService } from '@modules/products/bag/services/cart.service';
import { PointsOption } from '@modules/rewards/components/points-option/points-option';
import { WalletOption } from '@modules/wallet/components/wallet-option/wallet-option';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SavedAddress } from '@users/models/customer.model';
import { CustomerService } from '@users/services/customer.service';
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
  private readonly router = inject(Router);
  private readonly addresses = inject(CustomerService).addresses;
  protected readonly checkout = inject(CheckoutService);
  protected readonly cart = inject(CartService);
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly quote = this.checkout.quote;
  protected readonly method = this.checkout.paymentMethod;
  protected readonly isPaidByWallet = computed(() => !!this.quote()?.isPaidByWallet);
  protected readonly isAddressMissing = signal(false);
  protected readonly isPlacing = signal(false);
  protected readonly problem = signal('');
  /** Set while the shopper pays online. */
  protected readonly paymentRequest = signal<PaymentRequest | null>(null);
  private checkoutId = 0;

  constructor() {
    // The first saved address, until the shopper chooses.
    effect(() => {
      const addresses = this.addresses.value();
      const chosen = untracked(this.checkout.customerAddressId);
      if (!addresses.some(({ customerAddressId }) => customerAddressId === chosen)) {
        this.checkout.customerAddressId.set(addresses[0]?.customerAddressId ?? null);
      }
    });
  }

  protected chooseAddress({ customerAddressId }: SavedAddress): void {
    this.checkout.customerAddressId.set(customerAddressId);
    this.isAddressMissing.set(false);
  }

  protected async placeOrder(): Promise<void> {
    const addressId = this.checkout.customerAddressId();
    this.isAddressMissing.set(!addressId);
    this.problem.set('');
    if (!addressId || this.isPlacing()) return;
    this.isPlacing.set(true);
    try {
      const { checkoutId, payment } = await this.checkout.place();
      this.checkoutId = checkoutId;
      if (payment && payment.status !== 'paid') this.askPayment(payment, addressId);
      else this.finish();
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
      this.isPlacing.set(false);
      // Prices or stock may have changed.
      this.cart.reload();
      this.checkout.countAgain();
    }
  }

  protected async paymentFailed({ reason, mayBePaid }: PaymentFailure): Promise<void> {
    this.paymentRequest.set(null);
    this.isPlacing.set(false);
    this.problem.set(mayBePaid ? reason : `${reason} Your bag is still here.`);
    if (mayBePaid) return;
    // When this fails, the API gives the products free by itself after some minutes.
    await this.checkout.cancel(this.checkoutId).catch(() => undefined);
    this.cart.reload();
    this.checkout.countAgain();
  }

  protected finish(): void {
    this.paymentRequest.set(null);
    this.isPlacing.set(false);
    this.checkout.reset();
    this.cart.reload();
    void this.router.navigate(['/order-placed', this.checkoutId]);
  }

  private askPayment(payment: PaymentRequest['payment'], addressId: number): void {
    const address = this.addresses
      .value()
      .find(({ customerAddressId }) => customerAddressId === addressId);
    this.paymentRequest.set({
      payment,
      description: `Products in this order: ${this.cart.count()}`,
      ...(address && { customer: { name: address.fullName, phone: address.phone } }),
    });
  }
}
