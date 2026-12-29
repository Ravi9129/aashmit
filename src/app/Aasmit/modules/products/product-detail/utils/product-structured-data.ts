import { Product } from '@shared/models/product.model';
import { totalStock } from '@shared/utils/product-variants';

/** Price and stock for search engines. Ratings are left out while the reviews are samples. */
export function productStructuredData(product: Product): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.id,
    ...(product.imageUrl && { image: product.imageUrl }),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: `https://schema.org/${totalStock(product) ? 'InStock' : 'OutOfStock'}`,
    },
  };
}
