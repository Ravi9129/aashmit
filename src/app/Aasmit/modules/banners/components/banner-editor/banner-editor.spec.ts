import { CATEGORIES } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, fill, render } from '@shared/testing/render';
import { BannerDraft } from '../../services/banner.service';
import { BannerEditor } from './banner-editor';

describe('BannerEditor', () => {
  it('needs words and a category', async () => {
    const { fixture, element } = await render(BannerEditor, { categories: CATEGORIES });
    const sent: BannerDraft[] = [];
    fixture.componentInstance.saved.subscribe((draft) => sent.push(draft));
    clickText(element, 'Add banner');
    expect(sent).toEqual([]);
    const [heading, text] = element.querySelectorAll('input');
    for (const field of [heading, text]) {
      field.value = 'New season';
      field.dispatchEvent(new Event('input'));
    }
    fill(element, 'select', 'rings');
    clickText(element, 'Add banner');
    expect(sent[0]).toMatchObject({ heading: 'New season', path: '/category/jewellery/rings' });
  });
});
