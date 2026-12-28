import { render } from '@shared/testing/render';
import { AccountLinks } from './account-links';

describe('AccountLinks', () => {
  it('opens the account pages', async () => {
    const { element } = await render(AccountLinks);
    const paths = [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    expect(paths).toEqual([
      '/orders',
      '/payments',
      '/rewards',
      '/notifications',
      '/addresses',
      '/profile',
      '/support',
      '/seller/register',
    ]);
  });
});
