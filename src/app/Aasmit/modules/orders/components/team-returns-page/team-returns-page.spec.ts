import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { TeamReturnsPage } from './team-returns-page';

describe('TeamReturnsPage', () => {
  it('says when there is nothing to do', async () => {
    localStorage.clear();
    stubDialog();
    const { element } = await render(TeamReturnsPage, {
      heading: 'Returns',
      scope: 'all',
      allowedSteps: ['approved'],
    });
    expect(element.textContent).toContain('No returns here');
  });
});
