import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { MasterProductsPage } from './master-products-page';

describe('MasterProductsPage', () => {
  it('approves or sends back a waiting product', async () => {
    localStorage.clear();
    stubDialog();
    const { fixture, element } = await render(MasterProductsPage);
    const product = () => TestBed.inject(ListedProductService).productById('meera-pearl-strand')!;
    expect(element.querySelector('app-listed-product-row')?.textContent).toContain('Pearl Look');
    clickText(element, 'Do not approve');
    await fixture.whenStable();
    fill(element, 'dialog textarea', 'Add a clear photo');
    clickText(element, 'Send to seller');
    expect(product()).toMatchObject({ status: 'rejected', statusReason: 'Add a clear photo' });
    TestBed.inject(ListedProductService).save(product());
    await fixture.whenStable();
    clickText(element, 'Approve');
    expect(product().status).toBe('live');
  });
});
