import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { VendorPerformanceTable } from './vendor-performance-table';

describe('VendorPerformanceTable', () => {
  it('shows every vendor', async () => {
    fakeApi().on('GET /master/performance/vendors', [
      {
        vendorId: 1,
        vendorName: 'Shree Textiles',
        orders: 0,
        onTimePercent: null,
        goodPieces: 0,
        damagedPieces: 0,
      },
    ]);
    const { element } = await render(VendorPerformanceTable);
    expect(element.querySelector('tbody')?.textContent).toContain('Shree Textiles');
  });
});
