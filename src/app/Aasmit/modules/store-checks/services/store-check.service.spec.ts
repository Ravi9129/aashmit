import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { StoreCheckService } from './store-check.service';

describe('StoreCheckService', () => {
  it('tells which products are hidden by their category', () => {
    localStorage.clear();
    const service = TestBed.inject(StoreCheckService);
    const hidden = () => service.checks().filter(({ id }) => id.startsWith('category-'));
    expect(hidden()).toHaveLength(0);
    TestBed.inject(CategoryService).setCategoryActive('rings', false);
    expect(hidden().map(({ title }) => title)).toContain('Blue Stone Ring is hidden');
  });

  it('points at a shopper who cancels again and again', () => {
    localStorage.clear();
    const order = TestBed.inject(OrderService);
    const ids = ['A', 'B', 'C'];
    ids.forEach((id) => order.place(sampleOrder({ id })));
    const service = TestBed.inject(StoreCheckService);
    const shopper = () => service.checks().filter(({ id }) => id.startsWith('shopper-'));
    expect(shopper()).toHaveLength(0);
    ids.forEach((id) => order.cancel(id, 'Changed my mind'));
    expect(shopper()).toHaveLength(1);
  });
});
