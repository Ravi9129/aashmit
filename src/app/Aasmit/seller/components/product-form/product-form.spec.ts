import { BRANDS } from '@modules/brands/data/brands.data';
import { CATEGORIES, SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, render } from '@shared/testing/render';
import { ProductDraft } from '../../models/product-draft.model';
import { ProductDraftService } from '../../services/product-draft.service';
import { ProductForm } from './product-form';

describe('ProductForm', () => {
  it('refuses two colours with the same name', async () => {
    const value = new ProductDraftService().toDraft(SAMPLE_PRODUCTS[0]);
    const { fixture, element } = await render(ProductForm, {
      value: { ...value, colors: [value.colors[0], { ...value.colors[0], name: 'midnight ' }] },
      categories: CATEGORIES,
      brands: BRANDS,
    });
    const saved: ProductDraft[] = [];
    fixture.componentInstance.saved.subscribe((draft) => saved.push(draft));
    clickText(element, 'Save product');
    await fixture.whenStable();
    expect(element.textContent).toContain('Every colour needs its own name.');
    clickText(element, 'Remove colour');
    await fixture.whenStable();
    clickText(element, 'Save product');
    expect(saved[0]).toMatchObject({ name: 'Zip Travel Hoodie', sizes: 'S, M, L, XL, XXL' });
  });
});
