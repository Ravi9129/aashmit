import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { CustomerCareService } from '../../services/customer-care.service';
import { CustomerPage } from './customer-page';

describe('CustomerPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows the shopper, and stops cash on delivery', async () => {
    TestBed.inject(OrderService).place(sampleOrder());
    const { element } = await render(CustomerPage, { customerId: 'sample-shopper' });
    expect(element.querySelector('h1')?.textContent).toBe('Test Shopper');
    element.querySelector<HTMLInputElement>('app-toggle-field input')!.click();
    const care = TestBed.inject(CustomerCareService).careFor('sample-shopper');
    expect(care.isCashOnDeliveryBlocked).toBe(true);
  });

  it('says when nobody is found', async () => {
    const { element } = await render(CustomerPage, { customerId: 'nobody' });
    expect(element.textContent).toContain('Customer not found');
  });
});
