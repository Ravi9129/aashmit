import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { VendorDashboardPage } from './vendor-dashboard-page';

describe('VendorDashboardPage', () => {
  it('counts the orders of the signed in vendor', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[4]);
    const { element } = await render(VendorDashboardPage);
    expect(element.querySelectorAll('app-stat-tile').length).toBe(5);
    expect(element.textContent).toContain('Orders to answer');
  });
});
