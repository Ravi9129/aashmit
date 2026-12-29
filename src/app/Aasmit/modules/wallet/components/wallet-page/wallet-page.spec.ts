import { TestBed } from '@angular/core/testing';
import { GiftCardService } from '@modules/gift-cards/services/gift-card.service';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { WalletPage } from './wallet-page';

describe('WalletPage', () => {
  it('shows the balance and where it came from', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const cards = TestBed.inject(GiftCardService);
    const { id } = cards.create('x', { amount: 500, recipientName: 'A', message: '' }, 'T1');
    cards.redeem(id, 'sample-shopper');
    const { element } = await render(WalletPage);
    expect(element.querySelector('.balance')?.textContent).toContain('₹500');
    expect(element.textContent).toContain(`Gift card ending in ${id.slice(-4)}`);
  });
});
