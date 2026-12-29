import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { createVariants, optionLabel, pictureOf, sizesOf, totalStock } from './product-variants';

describe('product variants', () => {
  const hoodie = SAMPLE_PRODUCTS.find(({ id }) => id === 'zip-travel-hoodie')!;

  it('makes every colour in every size', () => {
    const ids = createVariants(['Dark red', 'Blue'], ['S', 'M'], 3).map(({ id }) => id);
    expect(ids).toEqual(['dark-red-s', 'dark-red-m', 'blue-s', 'blue-m']);
    expect(createVariants(['Blue'], [], 3)).toEqual([{ id: 'blue', color: 'Blue', stock: 3 }]);
  });

  it('reads sizes, stock and the picture of a colour', () => {
    expect(sizesOf(hoodie)).toEqual(['S', 'M', 'L', 'XL', 'XXL']);
    expect(totalStock(hoodie)).toBe(hoodie.variants.length * hoodie.variants[0].stock);
    expect(optionLabel(hoodie.variants[1])).toBe('Midnight, M');
    const photo = { ...hoodie, imageUrl: '/main.jpg' };
    expect(pictureOf(photo, 'Midnight').imageUrl).toBe('/main.jpg');
    expect(pictureOf(photo, 'Maroon').imageUrl).toBeUndefined();
  });
});
