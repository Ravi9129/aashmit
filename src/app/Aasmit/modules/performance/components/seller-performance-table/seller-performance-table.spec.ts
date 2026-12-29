import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { SellerPerformanceTable } from './seller-performance-table';

describe('SellerPerformanceTable', () => {
  it('marks a seller who packs late', async () => {
    localStorage.clear();
    const events = [{ status: 'placed' as const, on: '2026-01-01T00:00:00Z' }];
    TestBed.inject(OrderService).place(sampleOrder({ events }));
    const { element } = await render(SellerPerformanceTable);
    expect(element.querySelector('td.problem')?.textContent).toBe('100%');
  });
});
