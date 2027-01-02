import { fakeApi } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { DeliveryAreasPage } from './delivery-areas-page';

describe('DeliveryAreasPage', () => {
  it('changes the area with the same digits instead of adding a second one', async () => {
    fakeApi()
      .on('GET /master/areas', [
        { deliveryAreaId: 2, name: 'Pune', pinPrefix: '411', days: 1, isActive: true },
      ])
      .on('PUT /master/areas/2', {});
    const { fixture, element } = await render(DeliveryAreasPage, { scope: 'all' });
    const fields = element.querySelectorAll<HTMLElement>('app-form-field');
    fill(fields[0], 'input', 'Pune city');
    fill(fields[1], 'input', '411');
    fill(fields[2], 'input', '2');
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/areas/2')).toEqual([
      { name: 'Pune city', days: 2, isActive: true },
    ]);
  });
});
