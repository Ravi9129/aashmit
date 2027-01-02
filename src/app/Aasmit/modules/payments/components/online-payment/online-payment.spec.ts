import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { PaymentProblem } from '../../models/payment.model';
import { PaymentGatewayService } from '../../services/payment-gateway.service';
import { RazorpayService } from '../../services/razorpay.service';
import { provideTestPayments } from '../../testing/provide-test-payments';
import { OnlinePaymentWindow } from './online-payment';

describe('OnlinePaymentWindow', () => {
  const request = { amount: 500, description: 'Order' };
  beforeEach(stubDialog);

  async function start() {
    const { fixture, element } = await render(OnlinePaymentWindow, { request: null });
    const results: unknown[] = [];
    fixture.componentInstance.paid.subscribe(({ reference }) => results.push(reference));
    fixture.componentInstance.failed.subscribe((reason) => results.push(reason));
    fixture.componentRef.setInput('request', request);
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();
    return { results, element };
  }

  it('opens the test window while there are no keys', async () => {
    TestBed.configureTestingModule({ providers: [provideTestPayments()] });
    const { element } = await start();
    expect(element.querySelector('dialog')?.open).toBe(true);
  });

  it('pays with Razorpay when there is a key', async () => {
    const loadConfig = async () => ({ keyId: 'rzp_test_1', isTest: true });
    const pay = vi
      .fn()
      .mockResolvedValueOnce({ reference: 'pay_1' })
      .mockRejectedValueOnce(new PaymentProblem('Closed'));
    TestBed.configureTestingModule({
      providers: [
        { provide: PaymentGatewayService, useValue: { loadConfig } },
        { provide: RazorpayService, useValue: { pay } },
      ],
    });
    expect((await start()).results).toEqual(['pay_1']);
    expect((await start()).results).toEqual(['Closed']);
  });

  it('never counts as paid when the payment server is away', async () => {
    const loadConfig = () => Promise.reject(new Error('503'));
    TestBed.configureTestingModule({
      providers: [{ provide: PaymentGatewayService, useValue: { loadConfig } }],
    });
    const { results, element } = await start();
    expect(results).toEqual(['Online payment is not available right now. Nothing was charged.']);
    expect(element.querySelector('dialog')?.open).toBe(false);
  });
});
