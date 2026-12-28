import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { TeamPromotionsPage } from './team-promotions-page';

describe('TeamPromotionsPage', () => {
  it('sends a request of another seller to the master team', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const seller = await render(TeamPromotionsPage, { scope: 'own' });
    const option = seller.element.querySelectorAll('option')[1];
    fill(seller.element, 'select', option.value);
    clickText(seller.element, 'Ask to promote');
    await seller.fixture.whenStable();
    expect(seller.element.textContent).toContain('Waiting for approval');
    const master = await render(TeamPromotionsPage, { scope: 'all' });
    clickText(master.element, 'Approve');
    await master.fixture.whenStable();
    expect(master.element.textContent).toContain('Shown first');
  });
});
