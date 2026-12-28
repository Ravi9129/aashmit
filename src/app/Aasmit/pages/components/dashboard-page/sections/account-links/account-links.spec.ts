import { render } from '@shared/testing/render';
import { AccountLink, AccountLinks } from './account-links';

describe('AccountLinks', () => {
  it('shows where each link goes and what is there', async () => {
    const links: AccountLink[] = [
      { icon: 'box', label: 'Orders', detail: '2 orders', path: '/orders' },
      { icon: 'heart', label: 'Saved', detail: 'Nothing', path: '/dashboard', fragment: 'saved' },
    ];
    const { element } = await render(AccountLinks, { links });
    const cards = [...element.querySelectorAll('a')];
    expect(cards.map((card) => card.getAttribute('href'))).toEqual(['/orders', '/dashboard#saved']);
    expect(cards[0].textContent).toContain('2 orders');
  });
});
