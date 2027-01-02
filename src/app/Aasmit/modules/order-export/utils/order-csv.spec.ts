import { sampleOrder } from '@modules/orders/testing/sample-order';
import { toOrderCsv } from './order-csv';

describe('toOrderCsv', () => {
  it('has one line for each product', () => {
    const lines = toOrderCsv([sampleOrder({ storeName: 'Aasmit' })])
      .trim()
      .split('\n');
    expect(lines.length).toBe(2);
    expect(lines[1]).toContain('AAS-TEST');
    expect(lines[1]).toContain('2026-12-23');
  });
});
