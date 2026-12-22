import { render } from '@shared/testing/render';
import { TeamSupportPage } from './team-support-page';

describe('TeamSupportPage', () => {
  it('has the form for a question', async () => {
    localStorage.clear();
    const { element } = await render(TeamSupportPage, { role: 'vendor' });
    expect(element.textContent).toContain('How can we help?');
  });
});
