import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { PurchaseOrderService } from './purchase-order.service';

describe('PurchaseOrderService', () => {
  it('adds stock once, when the goods are received', () => {
    localStorage.clear();
    const service = TestBed.inject(PurchaseOrderService);
    const products = TestBed.inject(ListedProductService);
    const stock = () =>
      products.productById('heavyweight-tee')!.variants.find(({ id }) => id === 'maroon-m')!.stock;
    const before = stock();
    service.setStatus('PO-SAMPLE-1', 'received');
    expect(stock()).toBe(before);
    for (const status of ['accepted', 'dispatched', 'received', 'received'] as const) {
      service.setStatus('PO-SAMPLE-1', status);
    }
    expect(stock()).toBe(before + 50);
  });
});
