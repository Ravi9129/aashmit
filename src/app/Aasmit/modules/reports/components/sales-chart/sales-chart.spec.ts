import { render } from '@shared/testing/render';
import { SalesChart } from './sales-chart';

describe('SalesChart', () => {
  it('shows a day when the pointer is on it, and has a table', async () => {
    const days = [
      { day: '2026-12-22', amount: 500, orders: 1 },
      { day: '2026-12-23', amount: 1000, orders: 2 },
    ];
    const { fixture, element } = await render(SalesChart, { days });
    const slots = element.querySelectorAll<HTMLElement>('.slot');
    expect(slots[0].querySelector<HTMLElement>('.column')!.style.height).toBe('50%');
    slots[0].click();
    await fixture.whenStable();
    expect(element.querySelector('.reading')?.textContent).toContain('₹500');
    expect(element.querySelectorAll('tbody tr').length).toBe(2);
  });
});
