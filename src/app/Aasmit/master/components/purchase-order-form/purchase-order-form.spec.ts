import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, fill, render } from '@shared/testing/render';
import { SAMPLE_VENDORS } from '@vendor/data/vendors.data';
import { PurchaseOrderDetails } from '@vendor/models/purchase-order.model';
import { PurchaseOrderForm } from './purchase-order-form';

describe('PurchaseOrderForm', () => {
  it('offers the options of the chosen product', async () => {
    const { fixture, element } = await render(PurchaseOrderForm, {
      vendors: SAMPLE_VENDORS,
      products: SAMPLE_PRODUCTS,
    });
    const saved: PurchaseOrderDetails[] = [];
    fixture.componentInstance.saved.subscribe((details) => saved.push(details));
    const [vendor, product, variant] = element.querySelectorAll('app-form-field');
    fill(vendor as HTMLElement, 'select', 'sample-vendor');
    fill(product as HTMLElement, 'select', 'blue-stone-ring');
    await fixture.whenStable();
    fill(variant as HTMLElement, 'select', 'silver-and-blue');
    fill(element, 'app-form-field:nth-child(5) input', '120');
    fill(element, 'input[type=date]', '2027-01-15');
    clickText(element, 'Send to vendor');
    expect(saved).toEqual([
      {
        vendorId: 'sample-vendor',
        productId: 'blue-stone-ring',
        variantId: 'silver-and-blue',
        quantity: 1,
        unitCost: 120,
        neededBy: '2027-01-15',
      },
    ]);
  });
});
