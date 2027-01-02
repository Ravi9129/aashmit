import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { VendorPricesPage } from './vendor-prices-page';

describe('VendorPricesPage', () => {
  it('saves and removes a price of the vendor', async () => {
    let prices: object[] = [];
    fakeApi()
      .on('GET /vendor/prices', () => prices)
      .on('GET /vendor/prices/products', [{ productId: 4, name: 'Blue Stone Ring' }])
      .on('PUT /vendor/prices/4', ({ body }: { body: object }) => {
        prices = [
          {
            ...body,
            productId: 4,
            productName: 'Blue Stone Ring',
            changedAt: '2026-12-20T10:00:00Z',
          },
        ];
      })
      .on('DELETE /vendor/prices/4', () => void (prices = []));
    const { fixture, element } = await render(VendorPricesPage);
    fill(element, 'select', '4');
    fill(element, 'app-form-field:nth-child(2) input', '120');
    clickText(element, 'Save price');
    await fixture.whenStable();
    expect(element.querySelector('tbody')?.textContent).toContain('₹120');
    clickText(element, 'Remove');
    await fixture.whenStable();
    expect(element.textContent).toContain('No prices yet');
  });
});
