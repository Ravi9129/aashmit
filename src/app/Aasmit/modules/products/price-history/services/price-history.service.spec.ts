import { TestBed } from '@angular/core/testing';
import { DealService } from '@modules/deals/services/deal.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { PriceHistoryService } from './price-history.service';

describe('PriceHistoryService', () => {
  it('follows a changed price and a deal that starts and stops', () => {
    localStorage.clear();
    const listed = TestBed.inject(ListedProductService);
    const deals = TestBed.inject(DealService);
    const history = TestBed.inject(PriceHistoryService);
    const ring = () => listed.productById('blue-stone-ring')!;
    const prices = () => history.points('blue-stone-ring').map(({ price }) => price);
    expect(prices()).toEqual([]);
    listed.save({ ...ring(), price: 750 });
    expect(prices()).toEqual([699, 750]);
    deals.start(ring(), 500, new Date(Date.now() + 86_400_000).toISOString());
    expect(prices()).toEqual([699, 750, 500]);
    deals.stop('blue-stone-ring');
    expect(prices()).toEqual([699, 750, 500, 750]);
  });
});
