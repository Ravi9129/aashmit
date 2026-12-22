import { ProductQuestion, ProductReview } from '../models/review.model';

const sample = (
  id: string,
  productId: string,
  rating: number,
  title: string,
  option: string,
  text = 'Sample review. A shopper describes the fit, the feel and how they use it.',
): ProductReview => ({
  id,
  productId,
  customerId: `sample-${id}`,
  author: 'Sample shopper',
  rating,
  title,
  text,
  option,
  createdOn: '2026-12-20',
  helpfulFor: [],
  isHidden: false,
});

/** Shows the layout only. Remove before going live: a store may not publish made-up reviews. */
export const SAMPLE_PRODUCT_REVIEWS: ProductReview[] = [
  sample('r1', 'zip-travel-hoodie', 5, 'Sample: great for travel', 'Midnight, L'),
  sample('r2', 'zip-travel-hoodie', 4, 'Sample: warm and light', 'Maroon, M'),
  sample('r3', 'zip-travel-hoodie', 3, 'Sample: runs a little large', 'Forest, S'),
  sample('r4', 'heavyweight-tee', 5, 'Sample: holds its shape', 'Black, M'),
  sample('r5', 'heavyweight-tee', 4, 'Sample: good colour', 'Mustard, L'),
  sample('r6', 'washed-oxford-shirt', 4, 'Sample: soft from day one', 'Sky blue, M'),
  sample('r7', 'temple-pendant-necklace', 5, 'Sample: lovely for festivals', 'Gold and red'),
  sample('r8', 'peacock-drop-earrings', 4, 'Sample: light to wear', 'Peacock green'),
  sample('r9', 'blue-stone-ring', 5, 'Sample: looks bright', 'Silver and blue'),
  sample('r10', 'trail-zip-jacket', 4, 'Sample: useful pockets', 'Olive, L'),
];

export const SAMPLE_QUESTIONS: ProductQuestion[] = [
  {
    id: 'q1',
    productId: 'zip-travel-hoodie',
    customerId: 'sample-q1',
    question: 'Sample question: does the hood have a drawcord?',
    askedOn: '2026-12-20',
    answer: 'Sample answer from the seller.',
    isHidden: false,
  },
  {
    id: 'q2',
    productId: 'heavyweight-tee',
    customerId: 'sample-q2',
    question: 'Sample question: is it pre-washed?',
    askedOn: '2026-12-21',
    isHidden: false,
  },
];
