import { TestBed } from '@angular/core/testing';
import { DealService } from '@modules/deals/services/deal.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { PriceAlertService } from './price-alert.service';

describe('PriceAlertService', () => {
  it('is ready only when the price is lower than when it was asked', () => {
    localStorage.clear();
    const alerts = TestBed.inject(PriceAlertService);
    const product = TestBed.inject(CatalogService).products()[0];
    alerts.toggle('me', product);
    expect(alerts.readyFor('me')).toEqual([]);
    const endsOn = new Date(Date.now() + 86_400_000).toISOString();
    TestBed.inject(DealService).start(product, product.price - 100, endsOn);
    expect(alerts.readyFor('me').map((item) => item.product.price)).toEqual([product.price - 100]);
    expect(alerts.readyFor('other')).toEqual([]);
    alerts.toggle('me', product);
    expect(alerts.has('me', product.id)).toBe(false);
  });
});
