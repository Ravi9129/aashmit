import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { TeamReportPage } from './team-report-page';

describe('TeamReportPage', () => {
  it('asks the API for another period', async () => {
    fakeApi().on('GET /seller/reports/sales', {
      sales: 1300,
      orders: 1,
      averageOrder: 1300,
      cancelled: 0,
      returned: 0,
      days: [{ day: '2026-12-30', amount: 1300, orders: 1 }],
      products: [{ name: 'Blue Stone Ring', amount: 1300, count: 2 }],
      categories: [],
      payments: [],
    });
    const { fixture, element } = await render(TeamReportPage, { scope: 'own' });
    expect(element.textContent).toContain('Blue Stone Ring');
    clickText(element, '90 days');
    await fixture.whenStable();
    expect(fakeApi().requests.at(-1)?.query).toBe('days=90');
  });
});
