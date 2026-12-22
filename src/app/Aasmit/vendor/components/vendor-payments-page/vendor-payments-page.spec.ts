import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { SessionService } from '@users/core/services/session.service';
import { VendorPaymentsPage } from './vendor-payments-page';

describe('VendorPaymentsPage', () => {
  it('sends a bill for received stock', async () => {
    localStorage.clear();
    stubDialog();
    TestBed.inject(SessionService).signIn({
      role: 'vendor',
      name: 'V',
      accountId: 'sample-vendor',
    });
    const { fixture, element } = await render(VendorPaymentsPage);
    fill(element, 'app-vendor-bill-form select', 'PO-SAMPLE-2');
    fill(element, 'app-vendor-bill-form input', 'INV-7');
    clickText(element, 'Send bill');
    await fixture.whenStable();
    expect(element.querySelector('td')?.textContent).toBe('INV-7');
    expect(element.textContent).toContain('You can send a bill after');
  });
});
