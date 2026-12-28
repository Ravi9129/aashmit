import { render } from '@shared/testing/render';
import { StoreChecksPage } from './store-checks-page';

describe('StoreChecksPage', () => {
  it('opens without orders', async () => {
    localStorage.clear();
    const { element } = await render(StoreChecksPage);
    expect(element.querySelectorAll('li').length).toBeGreaterThan(0);
  });
});
