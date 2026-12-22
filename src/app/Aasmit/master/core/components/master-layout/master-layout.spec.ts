import { SessionService } from '@users/core/services/session.service';
import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { MASTER_LINKS } from '../../../data/master-navigation.data';
import { MasterLayout } from './master-layout';

describe('MasterLayout', () => {
  it('links every control page', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'master', name: 'M', accountId: 'master' });
    const { element } = await render(MasterLayout);
    expect(element.querySelectorAll('nav a').length).toBe(MASTER_LINKS.length);
  });
});
