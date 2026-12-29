import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, fill, render } from '@shared/testing/render';
import { VendorPriceDetails } from '../../models/vendor-price.model';
import { VendorPriceForm } from './vendor-price-form';

describe('VendorPriceForm', () => {
  it('sends a complete price only', async () => {
    const { fixture, element } = await render(VendorPriceForm, { products: SAMPLE_PRODUCTS });
    const saved: VendorPriceDetails[] = [];
    fixture.componentInstance.saved.subscribe((details) => saved.push(details));
    fill(element, 'select', 'blue-stone-ring');
    clickText(element, 'Save price');
    expect(saved).toEqual([]);
    fill(element, 'app-form-field:nth-child(2) input', '120');
    clickText(element, 'Save price');
    expect(saved).toEqual([
      { productId: 'blue-stone-ring', unitCost: 120, minimumPieces: 1, readyInDays: 7 },
    ]);
  });
});
