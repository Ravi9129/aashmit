import { render } from '@shared/testing/render';
import { CourierPerformancePage } from './courier-performance-page';

describe('CourierPerformancePage', () => {
  it('opens without parcels', async () => {
    localStorage.clear();
    const { element } = await render(CourierPerformancePage);
    expect(element.textContent).toContain('No parcels shipped yet');
  });
});
