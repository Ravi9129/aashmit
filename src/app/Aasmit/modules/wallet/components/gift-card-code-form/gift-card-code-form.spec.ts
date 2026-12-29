import { TestBed } from '@angular/core/testing';
import { GiftCardService } from '@modules/gift-cards/services/gift-card.service';
import { clickText, fill, render } from '@shared/testing/render';
import { GiftCardCodeForm } from './gift-card-code-form';

describe('GiftCardCodeForm', () => {
  it('adds a right code and explains a wrong one', async () => {
    localStorage.clear();
    const cards = TestBed.inject(GiftCardService);
    const { id } = cards.create('x', { amount: 500, recipientName: 'A', message: '' }, 'T1');
    const { fixture, element } = await render(GiftCardCodeForm, { customerId: 'a' });
    fill(element, 'input', 'WRONG');
    clickText(element, 'Add');
    await fixture.whenStable();
    expect(element.querySelector('.problem')).not.toBeNull();
    fill(element, 'input', id);
    clickText(element, 'Add');
    await fixture.whenStable();
    expect(element.textContent).toContain('Added to your wallet.');
  });
});
