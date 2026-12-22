import { render } from '@shared/testing/render';
import { StarRating } from './star-rating';

describe('StarRating', () => {
  it('says the rating in words', async () => {
    const { element } = await render(StarRating, { rating: 4.5, count: 12 });
    expect(element.textContent).toContain('4.5 out of 5 stars');
    expect(element.textContent).toContain('(12 reviews)');
  });
});
