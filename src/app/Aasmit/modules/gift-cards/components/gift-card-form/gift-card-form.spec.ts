import { clickText, fill, render } from '@shared/testing/render';
import { GiftCardDetails } from '../../models/gift-card.model';
import { GiftCardForm } from './gift-card-form';

describe('GiftCardForm', () => {
  it('sends the chosen amount with a name', async () => {
    const { fixture, element } = await render(GiftCardForm);
    const sent: GiftCardDetails[] = [];
    fixture.componentInstance.sent.subscribe((details) => sent.push(details));
    clickText(element, 'Buy gift card');
    expect(sent).toEqual([]);
    clickText(element, '₹2,000');
    fill(element, 'input:not([type=number])', 'Asha');
    clickText(element, 'Buy gift card');
    expect(sent).toEqual([{ amount: 2000, recipientName: 'Asha', message: '' }]);
  });
});
