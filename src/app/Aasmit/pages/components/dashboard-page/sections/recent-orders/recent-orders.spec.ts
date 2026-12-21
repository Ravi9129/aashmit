import { TestBed } from '@angular/core/testing';
import { SAMPLE_ACCOUNT } from '@pages/data/account.data';
import { RecentOrders } from './recent-orders';

describe('RecentOrders', () => {
  it('lists orders, or says there are none', async () => {
    const fixture = TestBed.createComponent(RecentOrders);
    fixture.componentRef.setInput('orders', SAMPLE_ACCOUNT.orders);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelectorAll('li').length).toBe(3);
    expect(element.textContent).toContain('1 item');

    fixture.componentRef.setInput('orders', []);
    await fixture.whenStable();
    expect(element.textContent).toContain('You have not ordered anything yet.');
  });
});
