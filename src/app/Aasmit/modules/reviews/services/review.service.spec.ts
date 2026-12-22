import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { ReviewService } from './review.service';

describe('ReviewService', () => {
  const details = { rating: 1, title: 'Too small', text: 'Runs small.' };
  let service: ReviewService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(ReviewService);
  });

  it('accepts one review, only after the product was delivered', () => {
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    service.save('sample-shopper', 'Asha', 'blue-stone-ring', details);
    expect(service.summary('blue-stone-ring').count).toBe(1);

    deliver(orders);
    expect(service.canReview('sample-shopper', 'zip-travel-hoodie')).toBe(false);
    service.save('sample-shopper', 'Asha', 'blue-stone-ring', details);
    service.save('sample-shopper', 'Asha', 'blue-stone-ring', { ...details, rating: 2 });
    expect(service.summary('blue-stone-ring')).toMatchObject({ count: 2, average: 3.5 });
    expect(service.reviewsFor('blue-stone-ring')[0].option).toBe('Silver and blue');
  });

  it('leaves hidden reviews out of the list and the average', () => {
    service.setHidden('r3', true);
    expect(service.summary('zip-travel-hoodie')).toMatchObject({ count: 2, average: 4.5 });
    expect(service.reviewsFor('zip-travel-hoodie').length).toBe(2);
  });

  it('counts each shopper once as helpful', () => {
    const helpful = () => service.reviews().find(({ id }) => id === 'r1')!.helpfulFor;
    service.toggleHelpful('r1', '');
    service.toggleHelpful('r1', 'a');
    expect(helpful()).toEqual(['a']);
    service.toggleHelpful('r1', 'a');
    expect(helpful()).toEqual([]);
  });
});
