import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCT_REVIEWS } from '../../data/reviews.data';
import { ReviewItem } from './review-item';

describe('ReviewItem', () => {
  it('lets a signed-in shopper mark it helpful', async () => {
    const review = SAMPLE_PRODUCT_REVIEWS[0];
    const { fixture, element } = await render(ReviewItem, { review, customerId: '' });
    expect(element.querySelector('button')).toBeNull();
    fixture.componentRef.setInput('customerId', 'me');
    await fixture.whenStable();
    let count = 0;
    fixture.componentInstance.helpfulToggled.subscribe(() => count++);
    element.querySelector('button')!.click();
    expect(count).toBe(1);
    expect(element.textContent).toContain('Midnight, L');
  });
});
