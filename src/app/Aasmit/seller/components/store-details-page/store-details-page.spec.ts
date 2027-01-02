import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { sampleCompany } from '../../testing/sample-company';
import { StoreDetailsPage } from './store-details-page';

describe('StoreDetailsPage', () => {
  it('saves the store name and keeps holiday mode as it is', async () => {
    localStorage.clear();
    signInAs({ role: 'seller' });
    fakeApi()
      .on('GET /seller/company', sampleCompany({ isAway: true }))
      .on('PUT /seller/company', ({ body }: { body: object }) => ({ ...sampleCompany(), ...body }));
    const { fixture, element } = await render(StoreDetailsPage);
    await vi.waitFor(() => expect(element.querySelector('app-seller-form')).not.toBeNull());
    await fixture.whenStable();
    fill(element, 'app-seller-form input', 'Meera Studio');
    clickText(element, 'Save details');
    await vi.waitFor(() => expect(element.textContent).toContain('Saved.'));
    expect(fakeApi().bodies('PUT /seller/company')[0]).toMatchObject({
      storeName: 'Meera Studio',
      isAway: true,
    });
  });
});
