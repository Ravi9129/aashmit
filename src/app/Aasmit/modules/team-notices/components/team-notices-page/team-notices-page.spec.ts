import { clickText, fill, render } from '@shared/testing/render';
import { TeamNoticesPage } from './team-notices-page';

describe('TeamNoticesPage', () => {
  it('shows a new notice to the chosen team', async () => {
    localStorage.clear();
    const { fixture, element } = await render(TeamNoticesPage);
    fill(element, 'select', 'vendor');
    fill(element, 'textarea', 'Send bills before Friday');
    clickText(element, 'Show notice');
    await fixture.whenStable();
    expect(element.querySelector('app-toggle-field')?.textContent).toContain('Vendors');
  });
});
