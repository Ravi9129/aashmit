import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { sampleTeamOrder } from '@modules/orders/testing/sample-team-order';
import { RunSheetPage } from './run-sheet-page';

describe('RunSheetPage', () => {
  it('starts the round of a courier', async () => {
    const path = 'POST /logistic/shipments/10000001/next-step';
    fakeApi()
      .on('GET /logistic/run-sheets', [
        {
          courierId: 1,
          courierName: 'Fast',
          toCollect: 1300,
          stops: [sampleTeamOrder({ status: 'shipped' })],
        },
      ])
      .on(path, sampleTeamOrder());
    const { fixture, element } = await render(RunSheetPage);
    const start = [...element.querySelectorAll('button')].find((button) =>
      /out for delivery|start/i.test(button.textContent ?? ''),
    )!;
    start.click();
    await fixture.whenStable();
    expect(fakeApi().bodies(path)).toEqual([{ status: 'out-for-delivery' }]);
  });
});
