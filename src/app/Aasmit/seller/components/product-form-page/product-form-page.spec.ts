import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { ProductFormPage } from './product-form-page';

describe('ProductFormPage', () => {
  const choices = {
    categories: [{ categoryId: 4, slug: 'rings', label: 'Rings', departmentLabel: 'Jewellery' }],
    brands: [{ brandId: 6, name: 'Meera' }],
  };

  it('saves the changes of a product', async () => {
    fakeApi()
      .on('GET /seller/products/choices', choices)
      .on('GET /seller/products/3', sampleTeamProduct())
      .on('PUT /seller/products/3', sampleTeamProduct());
    const { fixture, element } = await render(ProductFormPage, { productId: '3' });
    fill(element, 'input', 'Silver Band');
    clickText(element, 'Save product');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /seller/products/3')[0]).toMatchObject({
      name: 'Silver Band',
      brandId: 6,
      hsnCode: '7117',
      gstPercent: 3,
    });
  });

  it('keeps the form and shows why a product was not saved', async () => {
    fakeApi()
      .on('GET /seller/products/choices', choices)
      .on('GET /seller/products/3', sampleTeamProduct())
      .on('PUT /seller/products/3', refuse(409, 'This name is taken.'));
    const { fixture, element } = await render(ProductFormPage, { productId: '3' });
    clickText(element, 'Save product');
    await fixture.whenStable();
    expect(element.textContent).toContain('This name is taken.');
    expect(element.querySelector<HTMLInputElement>('input')!.value).toBe('Silver Ring');
  });

  it('sends a seller without a brand to the brands page', async () => {
    fakeApi().on('GET /seller/products/choices', { ...choices, brands: [] });
    const { element } = await render(ProductFormPage);
    expect(element.querySelector('a[href="/seller/brands"]')).not.toBeNull();
  });
});
