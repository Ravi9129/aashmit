import { Product, ProductVariant } from '../models/product.model';
import { toSlug } from './create-id';

/** Every colour in every size, all with the same starting stock. */
export function createVariants(
  colors: readonly string[],
  sizes: readonly string[],
  stock: number,
): ProductVariant[] {
  return colors.flatMap((color): ProductVariant[] =>
    sizes.length
      ? sizes.map((size) => ({ id: toSlug(`${color} ${size}`), color, size, stock }))
      : [{ id: toSlug(color), color, stock }],
  );
}

export function totalStock(product: Product): number {
  return product.variants.reduce((sum, { stock }) => sum + stock, 0);
}

/** Sizes in the order they were entered. Empty when the product has no sizes. */
export function sizesOf(product: Product): string[] {
  return [...new Set(product.variants.flatMap(({ size }) => size ?? []))];
}

/** For example "Maroon, M". */
export function optionLabel({ color, size }: { color: string; size?: string }): string {
  return size ? `${color}, ${size}` : color;
}

/** The photo or drawing of one colour. */
export function pictureOf(product: Product, colorName: string): ProductPicture {
  const color = product.colors.find(({ name }) => name === colorName) ?? product.colors[0];
  if (!color) return { artwork: product.artwork, imageUrl: product.imageUrl };
  return {
    artwork: color.artwork,
    imageUrl: color.imageUrls?.[0] ?? (color === product.colors[0] ? product.imageUrl : undefined),
  };
}

export interface ProductPicture {
  artwork: Product['artwork'];
  imageUrl?: string;
}
