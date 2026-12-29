import { clickText, render } from '@shared/testing/render';
import { PickList } from './pick-list';

describe('PickList', () => {
  it('shows the pieces and prints', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    const item = { key: 'a', name: 'Ring', option: 'Silver', quantity: 4, orderIds: ['A', 'B'] };
    const { element } = await render(PickList, { items: [item] });
    expect(element.querySelector('tbody')?.textContent).toContain('A, B');
    clickText(element, 'Print pick list');
    expect(print).toHaveBeenCalled();
  });
});
