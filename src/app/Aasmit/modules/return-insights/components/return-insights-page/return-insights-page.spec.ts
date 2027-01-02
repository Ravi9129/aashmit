import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { ReturnInsightsPage } from './return-insights-page';

describe('ReturnInsightsPage', () => {
  it('says when nothing came back', async () => {
    localStorage.clear();
    fakeApi().on('GET /master/return-insights', { items: [], total: 0 });
    const { element } = await render(ReturnInsightsPage, { scope: 'all' });
    expect(element.textContent).toContain('No returns yet');
  });
});
