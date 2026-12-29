import { render } from '@shared/testing/render';
import { GiftCardTile } from './gift-card-tile';

describe('GiftCardTile', () => {
  const card = {
    id: 'ABCDEFGHJKMNPQRS',
    amount: 1000,
    buyerId: 'a',
    recipientName: 'Asha',
    message: 'Enjoy',
    boughtOn: '2026-12-29T10:00:00.000Z',
    paymentReference: 'T1',
  };

  it('shows the code until it is used', async () => {
    const { fixture, element } = await render(GiftCardTile, { card });
    expect(element.textContent).toContain('ABCD EFGH JKMN PQRS');
    expect(element.querySelector('button')).not.toBeNull();
    fixture.componentRef.setInput('card', { ...card, redeemedOn: '2026-12-30T10:00:00.000Z' });
    await fixture.whenStable();
    expect(element.textContent).toContain('Used on');
    expect(element.querySelector('button')).toBeNull();
  });
});
