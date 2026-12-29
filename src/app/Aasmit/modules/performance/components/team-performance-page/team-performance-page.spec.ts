import { render } from '@shared/testing/render';
import { TeamPerformancePage } from './team-performance-page';

describe('TeamPerformancePage', () => {
  it('shows all three teams', async () => {
    localStorage.clear();
    const { element } = await render(TeamPerformancePage);
    expect(element.querySelectorAll('h2').length).toBe(3);
  });
});
