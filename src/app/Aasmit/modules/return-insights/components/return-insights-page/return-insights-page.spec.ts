import { render } from '@shared/testing/render';
import { ReturnInsightsPage } from './return-insights-page';

describe('ReturnInsightsPage', () => {
  it('says when nothing came back', async () => {
    localStorage.clear();
    const { element } = await render(ReturnInsightsPage, { scope: 'all' });
    expect(element.textContent).toContain('No returns yet');
  });
});
