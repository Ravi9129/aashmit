import { SessionService } from '@users/core/services/session.service';
import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { MasterDashboardPage } from './master-dashboard-page';

describe('MasterDashboardPage', () => {
  it('counts what waits and says what shoppers see', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'master', name: 'M', accountId: 'master' });
    const { fixture, element } = await render(MasterDashboardPage);
    const numbers = [...element.querySelectorAll('app-stat-tile strong')].map((i) => i.textContent);
    expect(numbers).toEqual(['0', '0', '1', '1', '1', '0', '0', '0', '0']);
    expect(element.textContent).toContain('only the Aasmit store and brand');
    TestBed.inject(MarketplaceSettingsService).update({
      sellersAllowed: true,
      otherBrandsAllowed: true,
    });
    await fixture.whenStable();
    expect(element.textContent).toContain('approved sellers and brands');
  });
});
