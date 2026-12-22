import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { render } from '@shared/testing/render';
import { BrandPage } from './brand-page';

describe('BrandPage', () => {
  it('shows another brand only when the master settings allow it', async () => {
    localStorage.clear();
    const { fixture, element } = await render(BrandPage, { brandId: 'meera' });
    expect(element.textContent).toContain('This brand is not available');
    TestBed.inject(MarketplaceSettingsService).update({
      sellersAllowed: true,
      otherBrandsAllowed: true,
    });
    await fixture.whenStable();
    expect(element.querySelectorAll('app-product-card').length).toBe(1);
  });
});
