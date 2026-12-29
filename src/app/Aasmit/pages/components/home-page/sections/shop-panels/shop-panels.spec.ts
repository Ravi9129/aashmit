import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SHOP_PANELS } from '@pages/data/home.data';
import { ShopPanels } from './shop-panels';

describe('ShopPanels', () => {
  it('fills every panel with four products that exist', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ShopPanels);
    fixture.componentRef.setInput('panels', SHOP_PANELS);
    await fixture.whenStable();
    const panels: Element[] = [...fixture.nativeElement.querySelectorAll('.panel')];
    expect(panels.map((panel) => panel.querySelectorAll('.tiles a').length)).toEqual(
      SHOP_PANELS.map(() => 4),
    );
    expect(panels[0].querySelector('.tiles a')?.getAttribute('href')).toBe(
      '/category/clothing/hoodies',
    );
    expect(panels[0].querySelector('.more')?.getAttribute('href')).toBe(SHOP_PANELS[0].path);
  });
});
