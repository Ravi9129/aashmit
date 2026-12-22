import { TestBed } from '@angular/core/testing';
import { ReviewService } from '@modules/reviews/services/review.service';
import { clickText, render } from '@shared/testing/render';
import { MasterReviewsPage } from './master-reviews-page';

describe('MasterReviewsPage', () => {
  it('hides a review from shoppers', async () => {
    localStorage.clear();
    const { element } = await render(MasterReviewsPage);
    const service = TestBed.inject(ReviewService);
    const { productId } = service.reviews()[0];
    const before = service.reviewsFor(productId).length;
    clickText(element, 'Hide');
    expect(service.reviewsFor(productId).length).toBe(before - 1);
  });
});
