import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCT_REVIEWS } from '../../data/reviews.data';
import { ReviewService } from '../../services/review.service';
import { FitSummary } from './fit-summary';

describe('FitSummary', () => {
  it('needs three answers', async () => {
    localStorage.clear();
    const { fixture, element } = await render(FitSummary, { productId: 'zip-travel-hoodie' });
    expect(element.textContent?.trim()).toBe('');
    const reviews = TestBed.inject(ReviewService)['records'];
    for (const [index, fit] of (['true', 'true', 'large'] as const).entries()) {
      reviews.update(SAMPLE_PRODUCT_REVIEWS[index].id, { fit });
    }
    await fixture.whenStable();
    expect(element.textContent).toContain('2 of 3 buyers say it is true to size');
  });
});
