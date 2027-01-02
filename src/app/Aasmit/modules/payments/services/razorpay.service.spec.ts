import { TestBed } from '@angular/core/testing';
import { RazorpayAnswer } from '../models/payment.model';
import { PaymentGatewayService } from './payment-gateway.service';
import { RazorpayService } from './razorpay.service';

const ANSWER = {
  razorpay_order_id: 'order_1',
  razorpay_payment_id: 'pay_1',
  razorpay_signature: 's',
};

interface Options {
  order_id: string;
  amount: number;
  handler(answer: RazorpayAnswer): void;
  modal: { ondismiss(): void };
}

describe('RazorpayService', () => {
  const config = { keyId: 'rzp_test_1', isTest: true };
  const request = { amount: 500, description: 'Order' };

  function setUp(act: (options: Options) => void, amount = 50_000): RazorpayService {
    vi.stubGlobal(
      'Razorpay',
      class {
        constructor(private readonly options: Options) {}
        open(): void {
          act(this.options);
        }
      },
    );
    TestBed.overrideProvider(PaymentGatewayService, {
      useValue: {
        createOrder: async () => 'order_1',
        confirm: async () => ({ kind: 'card', amount }),
      },
    });
    return TestBed.inject(RazorpayService);
  }

  afterEach(() => vi.unstubAllGlobals());

  it('gives the payment after the server confirmed it', async () => {
    const service = setUp((options) => {
      expect(options).toMatchObject({ order_id: 'order_1', amount: 50_000 });
      options.handler(ANSWER);
    });
    expect(await service.pay(request, config)).toMatchObject({
      kind: 'card',
      reference: 'pay_1',
      isTest: true,
    });
  });

  it('says when the shopper closed the window', async () => {
    const service = setUp((options) => options.modal.ondismiss());
    await expect(service.pay(request, config)).rejects.toThrow('closed the payment');
  });

  it('refuses a payment of another amount', async () => {
    const service = setUp((options) => options.handler(ANSWER), 100);
    await expect(service.pay(request, config)).rejects.toThrow('pay_1');
  });
});
