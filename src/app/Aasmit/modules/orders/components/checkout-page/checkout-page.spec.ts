import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { CheckoutQuote } from '../../models/checkout.model';
import { sampleOrder } from '../../testing/sample-order';
import { sampleOrderAnswer } from '../../testing/sample-team-order';
import { CheckoutPage } from './checkout-page';

const QUOTE: CheckoutQuote = {
  amounts: sampleOrderAnswer().amounts,
  walletBalance: 0,
  pointBalance: 0,
  onlineSaving: 0,
  isPaidByWallet: false,
  couponCode: null,
  couponProblem: null,
  delivery: null,
  expectedOn: '2026-12-28',
  cashProblem: null,
  onlineProblem: null,
  problem: null,
};

describe('CheckoutPage', () => {
  beforeEach(() => {
    localStorage.clear();
    signInAs({ role: 'customer' });
    fakeApi()
      .on('GET /customer/bag', {
        items: [{ variant: { productVariantId: 101, slug: 'zip-travel-hoodie' }, quantity: 2 }],
        savedItems: [],
      })
      .on('GET /customer/addresses', [{ customerAddressId: 4, ...sampleOrder().address }])
      .on('POST /customer/checkout/quote', QUOTE);
  });

  it('places the order with the amount the page showed', async () => {
    fakeApi().on('POST /customer/checkout', {
      checkoutId: 7,
      status: 'placed',
      amount: 1300,
      payment: null,
      orderNumbers: ['10000001'],
    });
    const { fixture, element } = await render(CheckoutPage);
    await fixture.whenStable();
    clickText(element, 'Place order');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /customer/checkout')).toEqual([
      expect.objectContaining({
        customerAddressId: 4,
        paymentMethod: 'cash-on-delivery',
        expectedTotal: 1300,
      }),
    ]);
    expect(TestBed.inject(Router).url).toBe('/order-placed/7');
  });

  it('asks for an address first', async () => {
    fakeApi().on('GET /customer/addresses', []);
    const { fixture, element } = await render(CheckoutPage);
    await fixture.whenStable();
    clickText(element, 'Place order');
    await fixture.whenStable();
    expect(element.textContent).toContain('Add a delivery address first.');
    expect(fakeApi().bodies('POST /customer/checkout')).toEqual([]);
  });

  it('stays on the page and shows why the order was refused', async () => {
    fakeApi().on('POST /customer/checkout', refuse(409, 'The price has changed.'));
    const { fixture, element } = await render(CheckoutPage);
    await fixture.whenStable();
    clickText(element, 'Place order');
    await fixture.whenStable();
    expect(element.textContent).toContain('The price has changed.');
  });
});
