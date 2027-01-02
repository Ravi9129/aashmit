import { render } from '@shared/testing/render';
import { GiftCardTile } from './gift-card-tile';

describe('GiftCardTile', () => {
  const card = {
    giftCardId: 1,
    code: 'ABCDEFGHJKMNPQRS',
    amount: 1000,
    recipientName: 'Asha',
    message: 'Enjoy',
    boughtAt: '2026-12-29T10:00:00.000Z',
    isRedeemed: false,
    isBlocked: false,
  };

  it('shows the code until it is used', async () => {
    const { fixture, element } = await render(GiftCardTile, { card });
    expect(element.textContent).toContain('ABCD EFGH JKMN PQRS');
    expect(element.querySelector('button')).not.toBeNull();
    fixture.componentRef.setInput('card', { ...card, isRedeemed: true });
    await fixture.whenStable();
    expect(element.textContent).toContain('Used');
    expect(element.querySelector('button')).toBeNull();
  });
});
