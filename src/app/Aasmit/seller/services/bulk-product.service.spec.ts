import { TestBed } from '@angular/core/testing';
import { BULK_TEMPLATE } from '../data/bulk-template.data';
import { ProductChoices } from '../models/product-choices.model';
import { toProductDetails } from '../utils/product-draft';
import { BulkProductService } from './bulk-product.service';

const CHOICES: ProductChoices = {
  categories: [{ categoryId: 2, slug: 'shirts', label: 'Shirts', departmentLabel: 'Clothing' }],
  brands: [{ brandId: 1, name: 'Aasmit' }],
};

describe('BulkProductService', () => {
  const read = (text: string) => TestBed.inject(BulkProductService).read(text, CHOICES);

  it('reads the example file', () => {
    const rows = read(BULK_TEMPLATE);
    if (typeof rows === 'string') throw new Error(rows);
    expect(rows[0].problems).toEqual([]);
    expect(toProductDetails(rows[0].draft)).toMatchObject({
      categoryId: 2,
      brandId: 1,
      price: 999,
      hsnCode: '6205',
      gstPercent: 5,
    });
  });

  it('names a wrong HSN code', () => {
    const rows = read(BULK_TEMPLATE.replace('6205', 'abc'));
    if (typeof rows === 'string') throw new Error(rows);
    expect(rows[0].problems.join()).toContain('HSN');
  });
});
