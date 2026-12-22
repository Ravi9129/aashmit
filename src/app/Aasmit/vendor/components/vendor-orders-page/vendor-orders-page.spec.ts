import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { VendorOrdersPage } from './vendor-orders-page';

describe('VendorOrdersPage', () => {
  it('shows only the orders of this vendor', async () => {
    localStorage.clear();
    stubDialog();
    TestBed.inject(SessionService).signIn({ role: 'vendor', name: 'Other', accountId: 'other' });
    const { fixture, element } = await render(VendorOrdersPage);
    expect(element.textContent).toContain('No purchase orders yet');
    TestBed.inject(SessionService).signIn(TEST_USERS[4]);
    await fixture.whenStable();
    expect(element.textContent).toContain('PO-SAMPLE-1');
  });
});
