import { TeamProduct } from '@modules/products/catalog/models/team-product.model';
import { ProductDetails } from '../models/product-details.model';
import { ProductDraft } from '../models/product-draft.model';

const clean = (texts: readonly string[]) => texts.map((text) => text.trim()).filter(Boolean);

const sizesOf = ({ colors }: TeamProduct) => [
  ...new Set(colors.flatMap(({ variants }) => variants.flatMap(({ size }) => size ?? []))),
];

/** Fills the form with a saved product. */
export function toProductDraft(product: TeamProduct): ProductDraft {
  return {
    name: product.name,
    categoryId: `${product.categoryId}`,
    brandId: `${product.brandId}`,
    price: product.price,
    compareAtPrice: product.compareAtPrice ?? 0,
    hsnCode: product.hsnCode ?? '',
    gstPercent: product.gstPercent,
    description: product.description,
    highlights: product.highlights.join('\n'),
    details: product.details.map(({ label, value }) => `${label}: ${value}`).join('\n'),
    sizes: sizesOf(product).join(', '),
    colors: product.colors.map(({ name, artwork, imageUrls, spinImageUrls }) => ({
      name,
      colorCode: artwork.color,
      imageUrls,
      spinImageUrls,
    })),
    startingStock: 0,
    isCashOnDeliveryAllowed: product.isCashOnDeliveryAllowed,
  };
}

/** Changes the form values into what the API saves. */
export function toProductDetails(draft: ProductDraft, badge: string | null = null): ProductDetails {
  return {
    name: draft.name.trim(),
    categoryId: Number(draft.categoryId),
    brandId: Number(draft.brandId),
    price: draft.price,
    compareAtPrice: draft.compareAtPrice > draft.price ? draft.compareAtPrice : null,
    hsnCode: draft.hsnCode.trim() || null,
    gstPercent: draft.gstPercent,
    description: draft.description.trim(),
    highlights: clean(draft.highlights.split('\n')),
    details: clean(draft.details.split('\n')).map((line) => {
      const [label, ...value] = line.split(':');
      return { label: label.trim(), value: value.join(':').trim() };
    }),
    badge,
    isCashOnDeliveryAllowed: draft.isCashOnDeliveryAllowed,
    colors: draft.colors.map((color) => ({ ...color, name: color.name.trim() })),
    sizes: [...new Set(clean(draft.sizes.split(',')))],
    startingStock: draft.startingStock,
  };
}
