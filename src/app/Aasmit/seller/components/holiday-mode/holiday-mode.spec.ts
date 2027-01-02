import { fakeApi, refuse } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { sampleCompany } from '../../testing/sample-company';
import { StoreDetailsPage } from '../store-details-page/store-details-page';

describe('HolidayMode', () => {
  it('switches the store, or says why not', async () => {
    localStorage.clear();
    signInAs({ role: 'seller' });
    fakeApi()
      .on('GET /seller/company', sampleCompany())
      .on('PUT /seller/company', refuse(400, 'Not possible now.'));
    const { element } = await render(StoreDetailsPage);
    await vi.waitFor(() => expect(element.querySelector('[role=switch]')).not.toBeNull());
    element.querySelector<HTMLElement>('[role=switch]')!.click();
    await vi.waitFor(() => expect(element.textContent).toContain('Not possible now.'));
    expect(fakeApi().bodies('PUT /seller/company')[0]).toMatchObject({ isAway: true });
  });
});
