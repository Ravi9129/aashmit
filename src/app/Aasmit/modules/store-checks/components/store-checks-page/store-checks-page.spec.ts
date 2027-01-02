import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { StoreChecksPage } from './store-checks-page';

describe('StoreChecksPage', () => {
  it('links each check to the page that solves it', async () => {
    const check = { recordId: 5, title: 'Look here', text: '' };
    fakeApi().on('GET /master/checks', {
      items: [
        { ...check, kind: 'shopper-problems' },
        { ...check, kind: 'sold-out' },
      ],
      total: 2,
    });
    const { element } = await render(StoreChecksPage);
    const links = [...element.querySelectorAll('li a')].map((link) => link.getAttribute('href'));
    expect(links).toEqual(['/master/customers/5', '/master/products']);
  });
});
