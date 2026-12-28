import { render } from '@shared/testing/render';
import { ActivityPage } from './activity-page';

describe('ActivityPage', () => {
  it('starts empty', async () => {
    localStorage.clear();
    const { element } = await render(ActivityPage);
    expect(element.textContent).toContain('No changes yet');
  });
});
