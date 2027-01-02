import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { provideTestPayments } from '@modules/payments/testing/provide-test-payments';
import { render } from '@shared/testing/render';
import { PaymentMethod } from './payment-method';

describe('PaymentMethod', () => {
  it('says why cash is not possible and offers online payment', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideTestPayments()] });
    const { fixture, element } = await render(PaymentMethod, {
      method: 'online',
      cashProblem: 'Cash on delivery is available up to ₹500.',
    });
    const [cash, online] = element.querySelectorAll('input');
    expect(cash.disabled).toBe(true);
    expect(online.checked).toBe(true);
    expect(element.textContent).toContain('up to ₹500');
    expect(element.textContent).toContain('Test mode');
    TestBed.inject(MarketplaceSettingsService).update({ onlinePayment: false });
    await fixture.whenStable();
    expect(online.disabled).toBe(true);
  });
});
