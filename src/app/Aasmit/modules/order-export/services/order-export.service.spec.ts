import { TestBed } from '@angular/core/testing';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { parseCsv } from '@shared/utils/csv';
import { OrderExportService } from './order-export.service';

describe('OrderExportService', () => {
  it('writes one line for each product', () => {
    localStorage.clear();
    const rows = parseCsv(TestBed.inject(OrderExportService).toCsv([sampleOrder()]));
    expect(rows).toHaveLength(1 + sampleOrder().lines.length);
    expect(rows[1][0]).toBe('AAS-TEST');
    expect(rows[1]).toHaveLength(rows[0].length);
  });
});
