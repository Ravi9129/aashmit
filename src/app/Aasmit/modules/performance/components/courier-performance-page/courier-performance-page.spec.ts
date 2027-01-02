import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { CourierPerformancePage } from './courier-performance-page';

describe('CourierPerformancePage', () => {
  it('opens without parcels', async () => {
    fakeApi().on('GET /logistic/performance', []);
    const { element } = await render(CourierPerformancePage);
    expect(element.textContent).toContain('No parcels shipped yet');
  });
});
