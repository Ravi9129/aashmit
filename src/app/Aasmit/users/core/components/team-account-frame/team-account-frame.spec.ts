import { render } from '@shared/testing/render';
import { TeamAccountFrame } from './team-account-frame';

describe('TeamAccountFrame', () => {
  it('shows the heading of the page', async () => {
    const { element } = await render(TeamAccountFrame, {
      heading: 'Vendor sign in',
      description: 'Bills',
    });
    expect(element.querySelector('h1')?.textContent).toBe('Vendor sign in');
  });
});
