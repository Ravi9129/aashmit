import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { fill } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { StockPage } from './stock-page';

describe('StockPage', () => {
  it('saves the stock of one option', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const fixture = TestBed.createComponent(StockPage);
    await fixture.whenStable();
    fill(fixture.nativeElement, 'input[type=number]', '2');
    await fixture.whenStable();
    const [variant] =
      TestBed.inject(ListedProductService).productById('meera-emerald-drops')!.variants;
    expect(variant.stock).toBe(2);
    expect(fixture.nativeElement.querySelector('.low')).not.toBeNull();
  });
});
