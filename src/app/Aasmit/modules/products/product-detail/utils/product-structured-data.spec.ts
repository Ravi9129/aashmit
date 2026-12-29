import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { productStructuredData } from '@modules/products/product-detail/utils/product-structured-data';

describe('productStructuredData', () => {
  it('has the price in rupees and the stock', () => {
    const product = { ...SAMPLE_PRODUCTS[0], variants: [] };
    expect(productStructuredData(product)).toMatchObject({
      offers: { priceCurrency: 'INR', availability: 'https://schema.org/OutOfStock' },
    });
  });
});
