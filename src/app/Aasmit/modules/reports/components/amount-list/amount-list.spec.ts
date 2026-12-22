import { render } from '@shared/testing/render';
import { AmountList } from './amount-list';

describe('AmountList', () => {
  it('shows the amount and the count', async () => {
    const { element } = await render(AmountList, {
      heading: 'Products',
      unit: 'pieces',
      items: [{ name: 'Ring', amount: 1300, count: 2 }],
    });
    expect(element.querySelector('li')?.textContent).toContain('2 pieces');
    expect(element.querySelector('strong')?.textContent).toBe('₹1,300');
  });
});
