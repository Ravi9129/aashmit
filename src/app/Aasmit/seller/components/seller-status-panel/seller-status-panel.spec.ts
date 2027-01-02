import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { sampleCompany } from '../../testing/sample-company';
import { SellerStatusPanel } from './seller-status-panel';

describe('SellerStatusPanel', () => {
  it('lets a rejected seller correct the details', async () => {
    const seller = sampleCompany({ status: 'rejected', statusReason: 'Address is not complete' });
    fakeApi().on('PUT /seller/company', sampleCompany({ status: 'in-review' }));
    const { element } = await render(SellerStatusPanel, { seller });
    expect(element.textContent).toContain('Address is not complete');
    clickText(element, 'Send again');
    await vi.waitFor(() => expect(fakeApi().bodies('PUT /seller/company').length).toBe(1));
  });
});
