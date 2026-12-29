import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { PackingList } from './packing-list';

describe('PackingList', () => {
  it('sends the chosen orders', async () => {
    localStorage.clear();
    const { fixture, element } = await render(PackingList, {
      orders: [sampleOrder(), sampleOrder({ id: 'AAS-2' })],
      actionLabel: 'Confirm',
      basePath: '/seller/orders',
    });
    const moved: string[][] = [];
    fixture.componentInstance.moved.subscribe((ids) => moved.push(ids));
    const [all, first] = element.querySelectorAll<HTMLInputElement>('input');
    all.click();
    await fixture.whenStable();
    first.click();
    await fixture.whenStable();
    clickText(element, 'Confirm (1)');
    expect(moved).toEqual([['AAS-2']]);
  });
});
