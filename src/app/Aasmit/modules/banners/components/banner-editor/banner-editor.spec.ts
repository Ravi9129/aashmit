import { HERO_SLIDES } from '@pages/data/home.data';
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
    fill(element, 'select', '/category/jewellery/rings');
    clickText(element, 'Add banner');
    expect(sent[0]).toMatchObject({ heading: 'New season', path: '/category/jewellery/rings' });
  });

  it('changes the words of a saved banner and keeps the rest', async () => {
    // This one opens a department, which is not in the list of categories.
    const banner = { ...HERO_SLIDES[1], isActive: true, imageUrl: 'data:,photo' };
    const { fixture, element } = await render(BannerEditor, { categories: CATEGORIES, banner });
    const sent: BannerDraft[] = [];
    fixture.componentInstance.saved.subscribe((draft) => sent.push(draft));
    fill(element, 'input', 'Diwali jewellery');
    clickText(element, 'Save banner');
    const { text, actionLabel, path, background, artworks, imageUrl } = banner;
    expect(sent).toEqual([
      { heading: 'Diwali jewellery', text, actionLabel, path, background, artworks, imageUrl },
    ]);
  });
});
