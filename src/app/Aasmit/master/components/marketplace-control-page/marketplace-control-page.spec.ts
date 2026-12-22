import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { MarketplaceControlPage } from './marketplace-control-page';

describe('MarketplaceControlPage', () => {
  it('opens the store to sellers', async () => {
    localStorage.clear();
    const { element } = await render(MarketplaceControlPage);
    const switches = element.querySelectorAll<HTMLInputElement>('[role=switch]');
    switches[0].click();
    switches[1].click();
    expect(TestBed.inject(MarketplaceSettingsService).settings()).toMatchObject({
      sellersAllowed: true,
      otherBrandsAllowed: true,
    });
  });
});
