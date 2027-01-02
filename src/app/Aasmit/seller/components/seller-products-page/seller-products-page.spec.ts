import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { SellerProductsPage } from './seller-products-page';

describe('SellerProductsPage', () => {
  it('hides a product, and shows a hidden one by saving it again', async () => {
    fakeApi()
      .on('GET /seller/products', { items: [sampleTeamProduct()], total: 1 })
      .on('POST /seller/products/3/hide', sampleTeamProduct({ status: 'hidden' }))
      .on('PUT /seller/products/3', sampleTeamProduct());
    const { fixture, element } = await render(SellerProductsPage);
    fakeApi().on('GET /seller/products', {
      items: [sampleTeamProduct({ status: 'hidden' })],
      total: 1,
    });
    clickText(element, 'Hide');
    await fixture.whenStable();
    clickText(element, 'Show again');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /seller/products/3')[0]).toMatchObject({
      name: 'Silver Ring',
      categoryId: 4,
      sizes: ['S', 'M'],
      colors: [{ name: 'Silver', colorCode: '#cccccc', imageUrls: ['https://photos.test/1.jpg'] }],
    });
  });
});
