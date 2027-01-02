import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, fill, render } from '@shared/testing/render';
import { CollectionDraft } from '../../services/collection.service';
import { CollectionEditor } from './collection-editor';

describe('CollectionEditor', () => {
  it('needs a product and keeps the order of choosing', async () => {
    const { fixture, element } = await render(CollectionEditor, { products: SAMPLE_PRODUCTS });
    const saved: CollectionDraft[] = [];
    fixture.componentInstance.saved.subscribe((draft) => saved.push(draft));
    fill(element, 'app-form-field input', 'Monsoon');
    fill(element, 'app-form-field:last-child input', 'For rain');
    clickText(element, 'Add collection');
    await fixture.whenStable();
    expect(element.textContent).toContain('Choose one product or more.');
    const boxes = element.querySelectorAll<HTMLInputElement>('[type="checkbox"]');
    boxes[1].click();
    boxes[0].click();
    clickText(element, 'Add collection');
    expect(saved).toEqual([
      {
        name: 'Monsoon',
        description: 'For rain',
        productIds: [SAMPLE_PRODUCTS[1].id, SAMPLE_PRODUCTS[0].id],
      },
    ]);
  });
});
