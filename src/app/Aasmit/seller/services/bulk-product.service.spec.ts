import { TestBed } from '@angular/core/testing';
import { BRANDS } from '@modules/brands/data/brands.data';
import { CATEGORIES } from '@modules/products/catalog/testing/sample-catalog';
import { BULK_TEMPLATE } from '../data/bulk-template.data';
import { BulkProductRow } from '../models/bulk-product.model';
import { BulkProductService } from './bulk-product.service';

describe('BulkProductService', () => {
  const choices = { categories: CATEGORIES, brands: BRANDS };
  const service = () => TestBed.inject(BulkProductService);

  it('accepts its own template', () => {
    const rows = service().read(BULK_TEMPLATE, choices) as BulkProductRow[];
    expect(rows[0].problems).toEqual([]);
    expect(rows[0].draft).toMatchObject({
      categorySlug: 'shirts',
      sizes: 'S, M, L',
      colors: [{ name: 'Maroon', color: '#7a0f2e' }, { name: 'Navy' }],
    });
  });

  it('explains what is wrong', () => {
    expect(service().read('name,price\nA,1', choices)).toContain('missing');
    const header = BULK_TEMPLATE.split('\n')[0];
    const rows = service().read(`${header}\nHat,Hats,Other,abc`, choices) as BulkProductRow[];
    expect(rows[0].problems.join()).toContain('Category "Hats"');
    expect(rows[0].problems.join()).toContain('Price');
  });
});
