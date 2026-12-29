import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { SellerPerformancePage } from './seller-performance-page';

describe('SellerPerformancePage', () => {
  it('gives advice to a late seller', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'seller', name: 'S', accountId: 'aasmit' });
    const events = [{ status: 'placed' as const, on: '2026-01-01T00:00:00Z' }];
    TestBed.inject(OrderService).place(sampleOrder({ events }));
    const { element } = await render(SellerPerformancePage);
    expect(element.textContent).toContain('Pack orders within 2 days');
  });
});
