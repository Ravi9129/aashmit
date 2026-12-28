import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { render } from '@shared/testing/render';
import { RegisterSteps } from './register-steps';

describe('RegisterSteps', () => {
  it('shows the costs from the master settings', async () => {
    localStorage.clear();
    TestBed.inject(MarketplaceSettingsService).update({ defaultCommissionPercent: 12 });
    const { element } = await render(RegisterSteps);
    expect(element.querySelector('dd')?.textContent).toBe('12%');
    expect(element.querySelectorAll('li').length).toBe(4);
  });
});
