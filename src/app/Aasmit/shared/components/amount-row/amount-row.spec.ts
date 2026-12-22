import { render } from '@shared/testing/render';
import { AmountRow } from './amount-row';

describe('AmountRow', () => {
  it('shows each amount in rupees', async () => {
    const { element } = await render(AmountRow, { amounts: [{ label: 'Paid', value: 12500 }] });
    expect(element.querySelector('dd')?.textContent).toBe('₹12,500');
  });
});
