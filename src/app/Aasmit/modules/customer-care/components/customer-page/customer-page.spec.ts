import { fakeApi, refuse } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { sampleTeamOrder } from '@modules/orders/testing/sample-team-order';
import { CustomerPage } from './customer-page';

describe('CustomerPage', () => {
  beforeEach(() => signInAs({ role: 'master' }));

  it('shows the shopper, and stops cash on delivery', async () => {
    const customer = {
      customerId: 5,
      fullName: 'Test Shopper',
      email: 'shopper@aasmit.test',
      phone: '9000000000',
      isCashOnDeliveryBlocked: false,
    };
    fakeApi()
      .on('GET /master/customers/5', { customer, notes: [] })
      .on('GET /master/customer-values', {
        items: [{ customerId: 5, phone: '9000000000', city: 'Pune', spent: 1300, orders: 1 }],
        total: 1,
      })
      .on('GET /master/orders', { items: [sampleTeamOrder()], total: 1 })
      .on('PUT /master/customers/5/cash-on-delivery');
    const { fixture, element } = await render(CustomerPage, { customerId: '5' });
    expect(element.querySelector('h1')?.textContent).toContain('Test Shopper');
    expect(element.textContent).toContain('10000001');
    element.querySelector<HTMLInputElement>('app-toggle-field input')!.click();
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/customers/5/cash-on-delivery')).toEqual([
      { isAllowed: false },
    ]);
  });

  it('says when nobody is found', async () => {
    fakeApi().on('GET /master/customers/9', refuse(404, 'There is no such shopper.'));
    const { element } = await render(CustomerPage, { customerId: '9' });
    expect(element.textContent).toContain('Customer not found');
  });
});
