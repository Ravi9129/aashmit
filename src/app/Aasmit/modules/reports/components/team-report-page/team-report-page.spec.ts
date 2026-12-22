import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { TeamReportPage } from './team-report-page';

describe('TeamReportPage', () => {
  it('changes the period', async () => {
    localStorage.clear();
    const tenDaysAgo = new Date(Date.now() - 10 * 86_400_000).toISOString();
    TestBed.inject(OrderService).place(
      sampleOrder({ events: [{ status: 'placed', on: tenDaysAgo }] }),
    );
    const { fixture, element } = await render(TeamReportPage, { scope: 'all' });
    expect(element.querySelector('dd')?.textContent).toBe('₹1,300');
    clickText(element, '7 days');
    await fixture.whenStable();
    expect(element.querySelector('dd')?.textContent).toBe('₹0');
  });
});
