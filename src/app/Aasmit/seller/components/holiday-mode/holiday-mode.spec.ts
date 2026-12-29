import { TestBed } from '@angular/core/testing';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { render } from '@shared/testing/render';
import { SellerAccountService } from '../../services/seller-account.service';
import { HolidayMode } from './holiday-mode';

describe('HolidayMode', () => {
  it('hides the products of the store and brings them back', () => {
    localStorage.clear();
    const sellers = TestBed.inject(SellerAccountService);
    const catalog = TestBed.inject(CatalogService);
    const count = catalog.products().length;
    sellers.setAway(OWN_SELLER_ID, true);
    expect(catalog.products()).toEqual([]);
    sellers.setAway(OWN_SELLER_ID, false);
    expect(catalog.products().length).toBe(count);
  });

  it('switches the store of the seller', async () => {
    localStorage.clear();
    const sellers = TestBed.inject(SellerAccountService);
    const { element } = await render(HolidayMode, { seller: sellers.sellerById(OWN_SELLER_ID)! });
    element.querySelector<HTMLElement>('input, button')!.click();
    expect(sellers.sellerById(OWN_SELLER_ID)!.isAway).toBe(true);
  });
});
