import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { checkListing } from './listing-check';

describe('checkListing', () => {
  it('gives full points to a complete product and names what is missing', () => {
    const base = SAMPLE_PRODUCTS[0];
    const complete = {
      ...base,
      name: 'Maroon Cotton Hoodie',
      description: 'word '.repeat(20),
      highlights: ['a', 'b', 'c'],
      details: ['a', 'b', 'c'].map((label) => ({ label, value: label })),
      colors: [{ ...base.colors[0], imageUrls: ['1.jpg', '2.jpg', '3.jpg'] }],
      variants: [{ ...base.variants[0], stock: 5 }],
    };
    expect(checkListing(complete)).toEqual({ score: 100, advice: [] });
    const check = checkListing({ ...complete, colors: [base.colors[0]], highlights: [] });
    expect(check.score).toBe(45);
    expect(check.advice[0]).toBe('Add a real photo.');
  });
});
