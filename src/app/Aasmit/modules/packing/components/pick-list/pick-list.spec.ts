import { clickText, render } from '@shared/testing/render';
import { PickList } from './pick-list';

describe('PickList', () => {
  it('shows the pieces and prints', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    const item = {
      productVariantId: 1,
      name: 'Ring',
      color: 'Silver',
      size: null,
      quantity: 4,
      orderNumbers: ['A', 'B'],
    };
    const { element } = await render(PickList, { items: [item] });
    expect(element.querySelector('tbody')?.textContent).toContain('A, B');
    clickText(element, 'Print pick list');
    expect(print).toHaveBeenCalled();
  });
});
