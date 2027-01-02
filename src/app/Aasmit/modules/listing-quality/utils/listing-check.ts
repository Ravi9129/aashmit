import { Product } from '@shared/models/product.model';

/** One thing that helps shoppers to decide. */
interface ListingRule {
  points: number;
  advice: string;
  isMet(product: Product): boolean;
}

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** Together 100 points. */
const RULES: ListingRule[] = [
  {
    points: 25,
    advice: 'Add a real photo.',
    isMet: ({ imageUrl, colors }) => !!imageUrl || colors.some((color) => color.imageUrls?.length),
  },
  {
    points: 15,
    advice: 'Add three photos or more of every colour.',
    isMet: ({ colors }) => colors.every((color) => (color.imageUrls?.length ?? 0) >= 3),
  },
  {
    points: 15,
    advice: 'Write a description of 20 words or more.',
    isMet: ({ description }) => words(description) >= 20,
  },
  {
    points: 10,
    advice: 'Use a name of three words or more, such as colour, material and kind.',
    isMet: ({ name }) => words(name) >= 3,
  },
  {
    points: 15,
    advice: 'Add three highlights or more.',
    isMet: ({ highlights }) => highlights.length >= 3,
  },
  {
    points: 10,
    advice: 'Fill in three details or more, such as material and care.',
    isMet: ({ details }) => details.length >= 3,
  },
  {
    points: 10,
    advice: 'Fill up every colour and size that is sold out.',
    isMet: ({ variants }) => variants.every(({ stock }) => stock > 0),
  },
];

export interface ListingCheck {
  /** 0 to 100. */
  score: number;
  /** What helps most comes first. */
  advice: string[];
}

export function checkListing(product: Product): ListingCheck {
  const missing = RULES.filter((rule) => !rule.isMet(product)).sort((a, b) => b.points - a.points);
  return {
    score: 100 - missing.reduce((sum, { points }) => sum + points, 0),
    advice: missing.map(({ advice }) => advice),
  };
}
