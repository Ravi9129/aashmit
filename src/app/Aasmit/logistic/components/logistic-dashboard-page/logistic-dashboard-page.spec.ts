import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { LogisticDashboardPage } from './logistic-dashboard-page';

describe('LogisticDashboardPage', () => {
  it('counts packed orders', async () => {
    localStorage.clear();
    TestBed.inject(OrderService).place(sampleOrder({ status: 'packed' }));
    const fixture = TestBed.createComponent(LogisticDashboardPage);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-stat-tile strong').textContent).toBe('1');
    expect(fixture.nativeElement.textContent).toContain('AAS-TEST');
  });
});
