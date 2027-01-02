import { Product } from '@shared/models/product.model';
import { ProductAnswer, ProductCardAnswer } from '../models/product-answer.model';
import { CATEGORIES, DEPARTMENTS } from './sample-categories';
import { SAMPLE_PRODUCTS } from './sample-products';

export { CATEGORIES, SAMPLE_PRODUCTS };

const stockOf = ({ variants }: Product) => variants.reduce((sum, { stock }) => sum + stock, 0);

/** Numbers the API would give: 1 for the first product, 101 for its first option. */
const numberOf = (product: Product) => SAMPLE_PRODUCTS.indexOf(product) + 1;

export function sampleCard(product: Product): ProductCardAnswer {
  return {
    productId: numberOf(product),
    slug: product.id,
    name: product.name,
    brandName: 'Aasmit',
    departmentSlug: product.department,
    categorySlug: product.categorySlug,
    price: product.price,
    compareAtPrice: product.compareAtPrice ?? null,
    dealEndsAt: null,
    rating: 0,
    reviewCount: 0,
    badge: product.badge ?? null,
    imageUrl: null,
    artwork: product.artwork,
    colorCount: product.colors.length,
    isInStock: stockOf(product) > 0,
    isSponsored: false,
  };
}

export function sampleProductAnswer(product: Product): ProductAnswer {
  const { productId, slug, name, brandName, departmentSlug, categorySlug, ...card } =
    sampleCard(product);
  return {
    productId,
    slug,
    name,
    brandName,
    departmentSlug,
    categorySlug,
    price: card.price,
    compareAtPrice: card.compareAtPrice,
    dealEndsAt: null,
    rating: 0,
    reviewCount: 0,
    badge: card.badge,
    store: {
      sellerId: 1,
      slug: 'aasmit',
      storeName: 'Aasmit',
      isOwnStore: true,
      isCashOnDeliveryAllowed: true,
    },
    brandSlug: 'aasmit',
    description: product.description,
    highlights: product.highlights,
    details: product.details,
    soldLately: 0,
    isCashOnDeliveryAllowed: true,
    sizeGuide: CATEGORIES.find((category) => category.slug === categorySlug)?.sizeGuide ?? null,
    colors: product.colors.map((color) => ({
      name: color.name,
      artwork: color.artwork,
      imageUrls: [],
      spinImageUrls: [],
      variants: product.variants
        .map((variant, index) => ({ variant, number: productId * 100 + index + 1 }))
        .filter(({ variant }) => variant.color === color.name)
        .map(({ variant, number }) => ({
          productVariantId: number,
          size: variant.size ?? null,
          stock: variant.stock,
        })),
    })),
  };
}

/** What the API answers about the sample products. Undefined for any other address. */
export function sampleCatalogAnswer(call: string, params: URLSearchParams): unknown {
  if (call === 'GET /store/departments') {
    return DEPARTMENTS.map((department) => ({
      ...department,
      categories: CATEGORIES.filter((category) => category.department === department.slug).map(
        ({ slug, label, artwork, sizeGuide }) => ({
          slug,
          label,
          artwork,
          imageUrl: null,
          sizeGuide: sizeGuide ?? null,
          productCount: SAMPLE_PRODUCTS.filter(({ categorySlug }) => categorySlug === slug).length,
        }),
      ),
    }));
  }
  if (call === 'GET /store/products') {
    const wanted = {
      department: params.get('department'),
      category: params.get('category'),
      words: params.get('words')?.toLowerCase() ?? '',
      slugs: params.getAll('slugs'),
    };
    const items = SAMPLE_PRODUCTS.filter(
      (product) =>
        (!wanted.department || product.department === wanted.department) &&
        (!wanted.category || product.categorySlug === wanted.category) &&
        (!wanted.slugs.length || wanted.slugs.includes(product.id)) &&
        product.name.toLowerCase().includes(wanted.words),
    ).map(sampleCard);
    return { items, total: items.length };
  }
  const slug = /^GET \/store\/products\/([^/]+)$/.exec(call)?.[1];
  const product = SAMPLE_PRODUCTS.find(({ id }) => id === slug);
  return product && sampleProductAnswer(product);
}
