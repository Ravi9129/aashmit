import { TestBed } from '@angular/core/testing';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { SalesReportService } from './sales-report.service';

describe('SalesReportService', () => {
  it('adds up the chosen days without cancelled orders', () => {
    localStorage.clear();
    const now = new Date('2026-12-23T12:00:00');
    const at = (on: string) => [{ status: 'placed' as const, on: new Date(on).toISOString() }];
    const orders = [
      sampleOrder({ id: 'A', events: at('2026-12-23T09:00:00') }),
      sampleOrder({ id: 'B', events: at('2026-12-21T09:00:00'), paymentMethod: 'online' }),
      sampleOrder({ id: 'C', events: at('2026-12-22T09:00:00'), status: 'cancelled' }),
      sampleOrder({ id: 'D', events: at('2026-11-01T09:00:00') }),
    ];
    const report = TestBed.inject(SalesReportService).report(orders, 7, now);
    expect(report).toMatchObject({
      sales: 2600,
      orders: 2,
      averageOrder: 1300,
      cancelled: 1,
      returned: 0,
    });
    expect(report.days.length).toBe(7);
    expect(report.days.at(-1)).toEqual({ day: '2026-12-23', amount: 1300, orders: 1 });
    expect(report.categories).toEqual([{ name: 'Rings', amount: 2600, count: 4 }]);
    expect(report.payments.map(({ name }) => name).sort()).toEqual(['Cash on delivery', 'Online']);
  });
});
