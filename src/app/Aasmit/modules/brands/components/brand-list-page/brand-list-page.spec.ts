import { render } from '@shared/testing/render';
import { BrandListPage } from './brand-list-page';

describe('BrandListPage', () => {
  it('shows only brands that shoppers may see', async () => {
    localStorage.clear();
    const { element } = await render(BrandListPage);
    expect([...element.querySelectorAll('strong')].map((name) => name.textContent)).toEqual([
      'Aasmit',
    ]);
  });
});
