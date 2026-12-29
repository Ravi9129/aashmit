import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { ReviewService } from '@modules/reviews/services/review.service';
import { MyReviewService } from './my-review.service';

describe('MyReviewService', () => {
  it('asks once for each delivered product', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const service = TestBed.inject(MyReviewService);
    orders.place(sampleOrder());
    orders.place(sampleOrder({ id: 'B' }));
    expect(service.toReview('sample-shopper')).toEqual([]);
    deliver(orders);
    deliver(orders, 'B');
    expect(service.toReview('sample-shopper').length).toBe(1);
    TestBed.inject(ReviewService).save('sample-shopper', 'A', 'blue-stone-ring', {
      rating: 5,
      title: 'Lovely',
      text: 'Shines',
    });
    expect(service.toReview('sample-shopper')).toEqual([]);
    expect(service.written('sample-shopper').length).toBe(1);
  });
});
