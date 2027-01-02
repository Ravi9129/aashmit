/** What shoppers write about, with the words that show it. */
export const REVIEW_TOPICS = [
  {
    id: 'fit',
    label: 'Fit and size',
    words: ['fit', 'fits', 'size', 'large', 'small', 'tight', 'loose'],
  },
  {
    id: 'fabric',
    label: 'Fabric and feel',
    words: ['fabric', 'feel', 'soft', 'cotton', 'warm', 'cloth'],
  },
  { id: 'comfort', label: 'Comfort', words: ['comfort', 'comfortable', 'light', 'heavy'] },
  { id: 'color', label: 'Colour', words: ['colour', 'color', 'shade', 'fade', 'faded', 'bright'] },
  {
    id: 'finish',
    label: 'Finish and shine',
    words: ['finish', 'shine', 'polish', 'stone', 'stones', 'tarnish'],
  },
  {
    id: 'quality',
    label: 'Quality',
    words: ['quality', 'shape', 'stitching', 'broke', 'broken', 'strong'],
  },
  {
    id: 'price',
    label: 'Value for money',
    words: ['price', 'value', 'worth', 'money', 'cheap', 'expensive'],
  },
  {
    id: 'delivery',
    label: 'Delivery',
    words: ['delivery', 'delivered', 'packing', 'parcel', 'late'],
  },
] as const;

export type ReviewTopicId = (typeof REVIEW_TOPICS)[number]['id'];
