import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { StoreCheckService } from './store-check.service';

describe('StoreCheckService', () => {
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
