import { TestBed } from '@angular/core/testing';
import { fill, render } from '@shared/testing/render';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { CommissionPage } from './commission-page';

describe('CommissionPage', () => {
  it('sets one category and clears it again', async () => {
    localStorage.clear();
    const { fixture, element } = await render(CommissionPage);
    const settings = TestBed.inject(MarketplaceSettingsService);
    const hoodies = element.querySelectorAll('label')[1];
    fill(hoodies, 'input', '15');
    await fixture.whenStable();
    expect(settings.commissionPercent('hoodies')).toBe(15);
    fill(hoodies, 'input', '');
    expect(settings.commissionPercent('hoodies')).toBe(10);
  });
});
