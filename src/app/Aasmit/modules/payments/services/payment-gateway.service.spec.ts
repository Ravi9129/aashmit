import { TestBed } from '@angular/core/testing';
import { PaymentGatewayService } from './payment-gateway.service';

describe('PaymentGatewayService', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('asks for the settings once and sends amounts in paise', async () => {
    const answers = [{ keyId: 'rzp_test_1', isTest: true }, { orderId: 'order_1' }];
    const fetchStub = vi.fn(async (_path: string, _options: RequestInit) =>
      Response.json(answers.shift()),
    );
    vi.stubGlobal('fetch', fetchStub);
    const service = TestBed.inject(PaymentGatewayService);
    await service.loadConfig();
    await service.loadConfig();
    expect(service.config()?.keyId).toBe('rzp_test_1');
    expect(await service.createOrder(1399.5)).toBe('order_1');
    expect(fetchStub).toHaveBeenCalledTimes(2);
    expect(fetchStub.mock.calls[1][1].body).toBe('{"amount":139950}');
  });

  it('fails when the server refuses', async () => {
    vi.stubGlobal('fetch', async () => new Response('', { status: 503 }));
    await expect(TestBed.inject(PaymentGatewayService).loadConfig()).rejects.toThrow('503');
  });
});
