import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { clickText } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { SellerProductsPage } from './seller-products-page';

describe('SellerProductsPage', () => {
  it('sends a hidden product back through approval', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const products = TestBed.inject(ListedProductService);
    const status = () => products.productById('meera-emerald-drops')?.status;
    const fixture = TestBed.createComponent(SellerProductsPage);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-listed-product-row').length).toBe(2);
    clickText(fixture.nativeElement, 'Hide');
    await fixture.whenStable();
    expect(status()).toBe('hidden');
    clickText(fixture.nativeElement, 'Show again');
    expect(status()).toBe('in-review');
  });
});
