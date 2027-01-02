import { render } from '@shared/testing/render';
import { MASTER_LINKS } from '../../../data/master-navigation.data';
import { MasterLayout } from './master-layout';
import { signInAs } from '@shared/testing/sign-in-as';

describe('MasterLayout', () => {
  it('links every control page', async () => {
    localStorage.clear();
    signInAs({ role: 'master', name: 'M', accountId: 'master' });
    const { element } = await render(MasterLayout);
    expect(element.querySelectorAll('nav a').length).toBe(MASTER_LINKS.length);
  });
});
