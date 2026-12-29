import { TestBed } from '@angular/core/testing';
import { CartService } from '@modules/products/bag/services/cart.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { QuickViewService } from '../../services/quick-view.service';
import { QuickViewDialog } from './quick-view-dialog';

describe('QuickViewDialog', () => {
  it('shows the chosen product and closes when the bag opens', async () => {
    stubDialog();
    const { fixture, element } = await render(QuickViewDialog);
    expect(element.querySelector('dialog')).toBeNull();
    TestBed.inject(QuickViewService).productId.set(SAMPLE_PRODUCTS[0].id);
    await fixture.whenStable();
    expect(element.textContent).toContain(SAMPLE_PRODUCTS[0].name);
    TestBed.inject(CartService).isOpen.set(true);
    await fixture.whenStable();
    expect(element.querySelector('dialog')).toBeNull();
  });
});
