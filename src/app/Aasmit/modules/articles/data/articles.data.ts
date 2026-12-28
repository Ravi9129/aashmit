import { Article } from '../models/article.model';

/** Starting articles. The master team can hide them and add more. */
export const ARTICLES: Article[] = [
  {
    id: 'layer-a-hoodie',
    title: 'Three ways to layer a hoodie',
    summary: 'Under a jacket, over a shirt, or on its own.',
    text: 'Under a jacket: choose a jacket one step looser than usual, so the hood sits flat and the arms can move. A dark hoodie under a lighter jacket keeps the look clean.\n\nOver a shirt: leave only the collar and the hem of the shirt showing. A plain shirt works best, because the hoodie already has pockets and cords.\n\nOn its own: pair it with slim joggers or chinos. When the top is loose, a narrower leg keeps the shape.',
    categorySlug: 'hoodies',
    publishedOn: '2026-12-20',
    isPublished: true,
  },
  {
    id: 'necklace-and-neckline',
    title: 'Match a necklace to the neckline',
    summary: 'A simple rule for round, V and collar necks.',
    text: 'Round neck: a long pendant that falls below the cloth gives the outfit a clear line.\n\nV neck: follow the V. A pendant that ends a little above the lowest point looks balanced.\n\nCollar: keep it short, or leave the neck free and wear larger earrings.\n\nWith a heavy necklace, choose small earrings. One strong piece is enough.',
    categorySlug: 'necklaces',
    publishedOn: '2026-12-18',
    isPublished: true,
  },
  {
    id: 'care-for-artificial-jewellery',
    title: 'Keep artificial jewellery bright',
    summary: 'Water, perfume and air are what make it dull.',
    text: 'Put jewellery on last, after perfume, cream and hair spray. Take it off first.\n\nKeep it away from water. Remove it before washing hands, bathing or swimming.\n\nWipe it with a soft dry cloth after wearing. Then keep every piece in its own closed pouch, so it does not scratch or turn dark.',
    categorySlug: 'earrings',
    publishedOn: '2026-12-15',
    isPublished: true,
  },
];
