import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { VendorPrice } from '../../models/vendor-price.model';
import { VendorPriceService } from '../../services/vendor-price.service';
import { VendorPriceList } from './vendor-price-list';

describe('VendorPriceList', () => {
  it('offers the prices of a product', async () => {
    localStorage.clear();
    TestBed.inject(VendorPriceService).save('sample-vendor', {
      productId: 'blue-stone-ring',
      unitCost: 120,
      minimumPieces: 20,
      readyInDays: 5,
    });
    const { fixture, element } = await render(VendorPriceList, { productId: 'blue-stone-ring' });
    const chosen: VendorPrice[] = [];
    fixture.componentInstance.chosen.subscribe((price) => chosen.push(price));
    expect(element.textContent).toContain('Shree Textiles');
    clickText(element, 'Use this price');
    expect(chosen[0].unitCost).toBe(120);
  });
});
