import { Injectable } from '@angular/core';
import { Product, ProductColor } from '@shared/models/product.model';
import { createId, toSlug } from '@shared/utils/create-id';
import { createVariants, sizesOf } from '@shared/utils/product-variants';
import { DraftOwner, ProductDraft } from '../models/product-draft.model';

const lines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** Changes a product into form values and back. */
@Injectable({ providedIn: 'root' })
export class ProductDraftService {
  toDraft(product: Product): ProductDraft {
    return {
      name: product.name,
      categorySlug: product.categorySlug,
      brandId: product.brandId,
      price: product.price,
      compareAtPrice: product.compareAtPrice ?? 0,
      description: product.description,
      highlights: product.highlights.join('\n'),
      details: product.details.map(({ label, value }) => `${label}: ${value}`).join('\n'),
      sizes: sizesOf(product).join(', '),
      colors: product.colors.map(({ name, artwork, imageUrls, spinImageUrls }) => ({
        name,
        color: artwork.color,
        photos: (imageUrls ?? []).join('\n'),
        spinPhotos: (spinImageUrls ?? []).join('\n'),
      })),
      startingStock: 0,
      cashOnDelivery: product.cashOnDelivery !== false,
    };
  }

  toProduct(draft: ProductDraft, { category, product, sellerId }: DraftOwner): Product {
    const colors = draft.colors.map((item): ProductColor => {
      const earlier = product?.colors.find(({ name }) => name === item.name.trim());
      const imageUrls = lines(item.photos);
      const spinImageUrls = lines(item.spinPhotos);
      return {
        name: item.name.trim(),
        artwork: {
          ...(earlier?.artwork ?? category.artwork),
          kind: category.artwork.kind,
          color: item.color,
        },
        ...(imageUrls.length && { imageUrls }),
        ...(spinImageUrls.length && { spinImageUrls }),
      };
    });
    const sizes = [
      ...new Set(
        draft.sizes
          .split(',')
          .map((size) => size.trim())
          .filter(Boolean),
      ),
    ];
    const variants = createVariants(
      colors.map(({ name }) => name),
      sizes,
      draft.startingStock,
    ).map((variant) => product?.variants.find(({ id }) => id === variant.id) ?? variant);
    return {
      id: product?.id ?? createId(toSlug(draft.name) || 'product').toLowerCase(),
      name: draft.name.trim(),
      department: category.department,
      categorySlug: category.slug,
      brandId: draft.brandId,
      sellerId,
      price: draft.price,
      compareAtPrice: draft.compareAtPrice > draft.price ? draft.compareAtPrice : undefined,
      ...(!draft.cashOnDelivery && { cashOnDelivery: false }),
      badge: product?.badge,
      colors,
      variants,
      description: draft.description.trim(),
      highlights: lines(draft.highlights),
      details: lines(draft.details).map((line) => {
        const [label, ...value] = line.split(':');
        return { label: label.trim(), value: value.join(':').trim() };
      }),
      imageUrl: colors[0].imageUrls?.[0] ?? product?.imageUrl,
      artwork: colors[0].artwork,
    };
  }
}
