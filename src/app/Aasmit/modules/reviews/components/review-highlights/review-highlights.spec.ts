import { clickText, render } from '@shared/testing/render';
import { SAMPLE_PRODUCT_REVIEWS } from '../../data/reviews.data';
import { ReviewHighlights } from './review-highlights';

describe('ReviewHighlights', () => {
  it('chooses a topic and lets it go again', async () => {
    const { fixture, element } = await render(ReviewHighlights, {
      reviews: SAMPLE_PRODUCT_REVIEWS.slice(0, 3),
    });
    const sent: unknown[] = [];
    fixture.componentInstance.changed.subscribe((topic) => sent.push(topic));
    clickText(element, 'Fit and size');
    fixture.componentRef.setInput('selected', 'fit');
    await fixture.whenStable();
    clickText(element, 'Fit and size');
    expect(sent).toEqual(['fit', null]);
  });
});
