import { TestBed } from '@angular/core/testing';
import { BannerService } from '@modules/banners/services/banner.service';
import { clickText, fill, render } from '@shared/testing/render';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { BannersPage } from './banners-page';

describe('BannersPage', () => {
  it('saves the message and hides a banner', async () => {
    localStorage.clear();
    const { fixture, element } = await render(BannersPage);
    fill(element, 'input', 'Diwali sale is on');
    clickText(element, 'Save message');
    await fixture.whenStable();
    expect(TestBed.inject(MarketplaceSettingsService).settings().announcement).toBe(
      'Diwali sale is on',
    );
    const count = TestBed.inject(BannerService).banners().length;
    clickText(element, 'Delete');
    expect(TestBed.inject(BannerService).banners().length).toBe(count - 1);
  });
});
