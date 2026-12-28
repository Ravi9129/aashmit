import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { TeamDealsPage } from './team-deals-page';

describe('TeamDealsPage', () => {
  it('starts and stops a deal, and never shows another seller', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[2]);
    const { fixture, element } = await render(TeamDealsPage, { scope: 'own' });
    expect(element.textContent).not.toContain('Emerald');
    fill(element, 'select', 'zip-travel-hoodie');
    fill(element, 'input[type="number"]', '999');
    fill(element, 'input[type="datetime-local"]', '2030-01-01T10:00');
    clickText(element, 'Start the deal');
    await fixture.whenStable();
    expect(element.querySelector('tbody')?.textContent).toContain('₹999');
    clickText(element, 'Stop now');
    await fixture.whenStable();
    expect(element.querySelector('tbody')?.textContent).toContain('Ended');
  });
});
