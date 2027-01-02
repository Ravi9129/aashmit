import { Product } from '@shared/models/product.model';
import { ProductAnswer, ProductCardAnswer } from '../models/product-answer.model';

/** A product of a list. Options, details and the seller come only with the whole product. */
export function cardToProduct(card: ProductCardAnswer): Product {
  return {
    id: card.slug,
    productId: card.productId,
    name: card.name,
    department: card.departmentSlug,
    categorySlug: card.categorySlug,
    brandId: '',
    brandName: card.brandName,
    sellerId: '',
    price: card.price,
    compareAtPrice: card.compareAtPrice ?? undefined,
    dealEndsOn: card.dealEndsAt ?? undefined,
    rating: card.rating,
    reviewCount: card.reviewCount,
    badge: card.badge ?? undefined,
    imageUrl: card.imageUrl ?? undefined,
    artwork: card.artwork,
    colorCount: card.colorCount,
    isInStock: card.isInStock,
    isSponsored: card.isSponsored,
    colors: [],
    variants: [],
    description: '',
    highlights: [],
    details: [],
  };
}

export function answerToProduct(answer: ProductAnswer): Product {
  const { store, colors } = answer;
  const variants = colors.flatMap(({ name, variants }) =>
    variants.map(({ productVariantId, size, stock }) => ({
      id: `${productVariantId}`,
      color: name,
      size: size ?? undefined,
      stock,
    })),
  );
  return {
    id: answer.slug,
    productId: answer.productId,
    name: answer.name,
    department: answer.departmentSlug,
    categorySlug: answer.categorySlug,
    brandId: answer.brandSlug,
    brandName: answer.brandName,
    sellerId: store.slug,
    storeName: store.storeName,
    price: answer.price,
    compareAtPrice: answer.compareAtPrice ?? undefined,
    dealEndsOn: answer.dealEndsAt ?? undefined,
    rating: answer.rating,
    reviewCount: answer.reviewCount,
    soldLately: answer.soldLately,
    badge: answer.badge ?? undefined,
    imageUrl: colors[0]?.imageUrls[0],
    artwork: colors[0].artwork,
    colorCount: colors.length,
    isInStock: variants.some(({ stock }) => stock > 0),
    sizeGuide: answer.sizeGuide ?? undefined,
    cashOnDelivery: answer.isCashOnDeliveryAllowed && store.isCashOnDeliveryAllowed,
    colors: colors.map(({ name, artwork, imageUrls, spinImageUrls }) => ({
      name,
      artwork,
      imageUrls,
      spinImageUrls,
    })),
    variants,
    description: answer.description,
    highlights: answer.highlights,
    details: answer.details,
  };
}
