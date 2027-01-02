import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { VendorsPage } from './vendors-page';

describe('VendorsPage', () => {
  it('orders stock that the stock planning page asked for', async () => {
    fakeApi()
      .on('GET /master/vendors', [
        {
          vendorId: 3,
          name: 'Shree Textiles',
          contactName: 'Shree',
          phone: '9876543210',
          email: '',
          address: 'Surat',
          hasSignIn: false,
          isActive: true,
        },
      ])
      .on('GET /master/purchase-orders', { items: [], total: 0 })
      .on('GET /master/purchase-orders/products', [
        {
          productId: 1,
          name: 'Blue Stone Ring',
          variants: [{ productVariantId: 101, color: 'Silver', size: null, stock: 2 }],
        },
      ])
      .on('GET /master/purchase-orders/products/1/prices', [
        {
          vendorId: 3,
          vendorName: 'Shree Textiles',
          productId: 1,
          productName: 'Blue Stone Ring',
          unitCost: 120,
          minimumPieces: 50,
          readyInDays: 7,
          changedAt: '2026-12-20T10:00:00Z',
        },
      ])
      .on('POST /master/purchase-orders', {});
    const inputs = { product: '1', option: '101', pieces: '20' };
    const { fixture, element } = await render(VendorsPage, inputs);
    clickText(element, 'Use this price');
    fill(element, 'input[type=date]', '2027-01-15');
    clickText(element, 'Send to vendor');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/purchase-orders')).toEqual([
      {
        vendorId: 3,
        productVariantId: 101,
        quantity: 50,
        unitCost: 120,
        neededBy: '2027-01-15',
      },
    ]);
  });
});
