import { TestBed } from '@angular/core/testing';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill } from '@shared/testing/render';
import { TEST_USERS } from '../../core/data/test-users.data';
import { SessionService } from '../../core/services/session.service';
import { CustomerService } from '../../services/customer.service';
import { AddressesPage } from './addresses-page';

describe('AddressesPage', () => {
  it('edits and removes an address', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const customer = TestBed.inject(CustomerService);
    customer.saveAddress('sample-shopper', sampleOrder().address);
    const fixture = TestBed.createComponent(AddressesPage);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    clickText(element, 'Edit');
    await fixture.whenStable();
    fill(element, 'input', 'New Name');
    clickText(element, 'Save address');
    await fixture.whenStable();
    expect(element.textContent).toContain('New Name');
    clickText(element, 'Remove');
    await fixture.whenStable();
    expect(element.textContent).toContain('No saved addresses');
  });
});
