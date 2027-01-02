import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { sampleCompany } from '@seller/testing/sample-company';
import { SellersPage } from './sellers-page';

describe('SellersPage', () => {
  it('approves a seller, without showing our own store', async () => {
    const seller = (changes: object) => ({
      ...sampleCompany({ status: 'in-review', ...changes }),
      isCashOnDeliveryBlocked: false,
      appliedAt: '2026-12-20T10:00:00Z',
    });
    fakeApi()
      .on('GET /store/departments/all', [
        { departmentId: 1, slug: 'jewellery', label: 'Jewellery' },
      ])
      .on('GET /master/sellers', {
        items: [seller({}), seller({ sellerId: 1, storeName: 'Own store', isOwnStore: true })],
        total: 2,
      })
      .on('PUT /master/sellers/2/status', seller({}));
    const { fixture, element } = await render(SellersPage);
    expect(element.textContent).toContain('Sells Jewellery');
    expect(element.textContent).not.toContain('Own store');
    clickText(element, 'Approve');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/sellers/2/status')).toEqual([
      { status: 'approved', reason: '' },
    ]);
  });
});
