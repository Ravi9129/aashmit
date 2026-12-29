import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { GiftCardService } from '../../services/gift-card.service';
import { MasterGiftCardsPage } from './master-gift-cards-page';

describe('MasterGiftCardsPage', () => {
  it('stops a card without showing its code', async () => {
    localStorage.clear();
    const service = TestBed.inject(GiftCardService);
    const { id } = service.create('a', { amount: 500, recipientName: 'A', message: '' }, 'T1');
    const { fixture, element } = await render(MasterGiftCardsPage);
    expect(element.textContent).not.toContain(id);
    clickText(element, 'Stop card');
    await fixture.whenStable();
    expect(service.cards()[0].isBlocked).toBe(true);
    expect(element.textContent).toContain('Allow again');
  });
});
