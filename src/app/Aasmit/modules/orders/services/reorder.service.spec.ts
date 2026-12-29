import { TestBed } from '@angular/core/testing';
import { CartService } from '@modules/products/bag/services/cart.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { sampleOrder } from '../testing/sample-order';
import { ReorderService } from './reorder.service';

describe('ReorderService', () => {
  it('adds what is in stock and names the rest', () => {
    localStorage.clear();
    const order = sampleOrder();
    const service = TestBed.inject(ReorderService);
    expect(service.addToBag(order)).toEqual([]);
    expect(TestBed.inject(CartService).count()).toBe(2);
    const { productId, variantId, name } = order.lines[0];
    TestBed.inject(ListedProductService).setStock(productId, variantId, 0);
    expect(service.addToBag(order)).toEqual([name]);
  });
});
