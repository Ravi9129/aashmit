import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { VendorPricesPage } from './vendor-prices-page';

describe('VendorPricesPage', () => {
  it('saves and removes a price of the vendor', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'vendor', name: 'V', accountId: 'v1' });
    const { fixture, element } = await render(VendorPricesPage);
    fill(element, 'select', 'blue-stone-ring');
    fill(element, 'app-form-field:nth-child(2) input', '120');
    clickText(element, 'Save price');
    await fixture.whenStable();
    expect(element.querySelector('tbody')?.textContent).toContain('₹120');
    clickText(element, 'Remove');
    await fixture.whenStable();
    expect(element.textContent).toContain('No prices yet');
  });
});
