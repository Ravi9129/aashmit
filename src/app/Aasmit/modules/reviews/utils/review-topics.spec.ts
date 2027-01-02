import { SAMPLE_PRODUCT_REVIEWS } from '../data/reviews.data';
import { reviewHighlights } from './review-topics';

describe('reviewHighlights', () => {
  const review = (rating: number, text: string) => ({
    ...SAMPLE_PRODUCT_REVIEWS[0],
    rating,
    title: '',
    text,
  });

  it('counts happy and unhappy reviews, and ignores a single mention', () => {
    const reviews = [
      review(5, 'Perfect fit.'),
      review(2, 'Too tight for my size'),
      review(5, 'Nice colour'),
      review(4, 'A fitting present'),
    ];
    expect(reviewHighlights(reviews)).toEqual([
      { id: 'fit', label: 'Fit and size', happy: 1, unhappy: 1 },
    ]);
  });
});
