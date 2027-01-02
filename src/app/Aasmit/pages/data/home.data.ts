import { FullLook, HeroSlide, Mood, Offer, Review, ShopPanel } from '../models/home-content.model';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'winter-layers',
    heading: 'Layers for colder days',
    text: 'Zip jackets and brushed hoodies that work from the morning walk to dinner out.',
    actionLabel: 'Shop jackets',
    path: '/category/clothing/jackets',
    background: '#5a0a22',
    followsTheme: true,
    textColor: '#fff6ee',
    artworks: [
      { kind: 'jacket', color: '#b98a4e', trim: '#f3e3d0', backdrop: '#7a1f38' },
      { kind: 'hoodie', color: '#ead9c3', trim: '#6e0d29', backdrop: '#8b3049' },
    ],
  },
  {
    id: 'festive-jewellery',
    heading: 'Jewellery that finishes the outfit',
    text: 'Artificial necklaces, earrings and bangles for festive days and ordinary ones.',
    actionLabel: 'Shop jewellery',
    path: '/category/jewellery',
    background: '#f6dfd6',
    textColor: '#4a0719',
    artworks: [
      { kind: 'necklace', color: '#c1861f', trim: '#8c1236', backdrop: '#fbf0e8' },
      { kind: 'earrings', color: '#c1861f', trim: '#0f6b6a', backdrop: '#efc9bd' },
    ],
  },
  {
    id: 'easy-sets',
    heading: 'Matching sets, no planning',
    text: 'Soft co-ords made as a pair, so getting dressed takes a minute.',
    actionLabel: 'Shop co-ords',
    path: '/category/clothing/co-ords',
    background: '#33423d',
    textColor: '#fff6ee',
    artworks: [
      { kind: 'co-ord', color: '#e6d2ae', trim: '#7a5b34', backdrop: '#f6e5bf' },
      { kind: 'co-ord', color: '#a9485a', trim: '#f8e6e4', backdrop: '#dcb463' },
    ],
  },
];

/** Sample offers. The codes are set in master/data/coupons.data.ts and must match. */
export const OFFERS: Offer[] = [
  {
    title: '10% off with AASMIT10',
    text: 'On orders of ₹1,499 or more, up to ₹500.',
    actionLabel: 'Shop all products',
    path: '/products',
  },
  {
    title: '₹150 off with SHINE150',
    text: 'On jewellery of ₹1,299 or more.',
    actionLabel: 'Shop jewellery',
    path: '/category/jewellery',
  },
  {
    title: 'Everyday T-shirts, ₹599',
    text: 'The everyday tee, in five sizes.',
    actionLabel: 'Shop T-shirts',
    path: '/category/clothing/t-shirts',
  },
];

export const SHOP_PANELS: ShopPanel[] = [
  {
    title: 'Winter layers',
    path: '/category/clothing/jackets',
    actionLabel: 'See all jackets',
    productIds: [
      'zip-travel-hoodie',
      'crew-neck-sweatshirt',
      'trail-zip-jacket',
      'quilted-city-jacket',
    ],
  },
  {
    title: 'Festive jewellery',
    path: '/category/jewellery',
    actionLabel: 'See all jewellery',
    productIds: [
      'temple-pendant-necklace',
      'peacock-drop-earrings',
      'blue-stone-ring',
      'festive-bangle-pair',
    ],
  },
  {
    title: 'Everyday clothing',
    path: '/category/clothing',
    actionLabel: 'See all clothing',
    productIds: [
      'washed-oxford-shirt',
      'heavyweight-tee',
      'relaxed-cargo-joggers',
      'stretch-travel-chinos',
    ],
  },
  {
    title: 'More to wear',
    path: '/products',
    actionLabel: 'See all products',
    productIds: [
      'lounge-co-ord-set',
      'poplin-full-sleeve-shirt',
      'brushed-fleece-hoodie',
      'soft-loop-sweatshirt',
    ],
  },
];

export const MOODS: Mood[] = [
  {
    title: 'Winter hoodies',
    path: '/category/clothing/hoodies',
    artwork: { kind: 'hoodie', color: '#ead9c3', trim: '#6e0d29', backdrop: '#6a0f2a' },
  },
  {
    title: 'Easy sweatshirts',
    path: '/category/clothing/sweatshirts',
    artwork: { kind: 'sweatshirt', color: '#9db4c6', trim: '#f4f8fb', backdrop: '#2f3d48' },
  },
  {
    title: 'Everyday tees',
    path: '/category/clothing/t-shirts',
    artwork: { kind: 't-shirt', color: '#f5efe4', trim: '#7a0f2e', backdrop: '#6b4c30' },
  },
  {
    title: 'Festive bangles',
    path: '/category/jewellery/bangles',
    artwork: { kind: 'bangles', color: '#dba23a', trim: '#f6d9dc', backdrop: '#43233f' },
  },
];

export const FULL_LOOK: FullLook = {
  heading: 'Shop the full look',
  text: 'A crisp shirt, travel chinos and one good ring. Add the whole outfit in one go.',
  productIds: ['washed-oxford-shirt', 'stretch-travel-chinos', 'blue-stone-ring'],
};

/** Sample text to show the layout. Replace with real, verified customer reviews. */
export const SAMPLE_REVIEWS: Review[] = [
  {
    product: 'Trail Zip Jacket',
    text: 'Sample review: this is where a customer describes the fit, the fabric and how they wear it.',
    author: 'Customer name',
    rating: 5,
  },
  {
    product: 'Peacock Drop Earrings',
    text: 'Sample review: a short note on weight, finish and how the colour looks in daylight.',
    author: 'Customer name',
    rating: 5,
  },
  {
    product: 'Relaxed Joggers',
    text: 'Sample review: a line or two on comfort, length and how it holds up after washing.',
    author: 'Customer name',
    rating: 4,
  },
];
