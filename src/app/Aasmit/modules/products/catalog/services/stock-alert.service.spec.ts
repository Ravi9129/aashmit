import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ListedProductService } from './listed-product.service';
import { StockAlertService } from './stock-alert.service';

describe('StockAlertService', () => {
  it('is ready when the option is back in stock', () => {
    localStorage.clear();
    const alerts = TestBed.inject(StockAlertService);
    const listed = TestBed.inject(ListedProductService);
    const { id, variants } = SAMPLE_PRODUCTS.find((item) => item.id === 'blue-stone-ring')!;
    listed.setStock(id, variants[0].id, 0);
    alerts.add('me', id, variants[0].id);
    expect(alerts.readyFor('me')).toEqual([]);
    listed.setStock(id, variants[0].id, 3);
    expect(alerts.readyFor('me').length).toBe(1);
    expect(alerts.readyFor('someone-else')).toEqual([]);
    alerts.remove(alerts.readyFor('me')[0].alert.id);
    expect(alerts.has('me', id, variants[0].id)).toBe(false);
  });
});
