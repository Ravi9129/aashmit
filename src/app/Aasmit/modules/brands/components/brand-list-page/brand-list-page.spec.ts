import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { BrandListPage } from './brand-list-page';

describe('BrandListPage', () => {
  it('puts the brand with most products first', async () => {
    fakeApi().on('GET /store/brands', [
      { brandId: 2, slug: 'meera', name: 'Meera', description: '', productCount: 3 },
      { brandId: 1, slug: 'aasmit', name: 'Aasmit', description: '', productCount: 16 },
    ]);
    const { element } = await render(BrandListPage);
    expect([...element.querySelectorAll('strong')].map((name) => name.textContent)).toEqual([
      'Aasmit',
      'Meera',
    ]);
  });
});
