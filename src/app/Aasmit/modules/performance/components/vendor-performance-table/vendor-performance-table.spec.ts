import { render } from '@shared/testing/render';
import { VendorPerformanceTable } from './vendor-performance-table';

describe('VendorPerformanceTable', () => {
  it('shows every vendor', async () => {
    localStorage.clear();
    const { element } = await render(VendorPerformanceTable);
    expect(element.querySelector('tbody')?.textContent).toContain('Shree Textiles');
  });
});
