import { SAMPLE_SETTINGS } from '@master/testing/sample-settings';
import { fakeApi, refuse } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { MarketplaceControlPage } from './marketplace-control-page';

describe('MarketplaceControlPage', () => {
  it('opens the store to sellers, or says why not', async () => {
    localStorage.clear();
    signInAs({ role: 'master' });
    fakeApi()
      .on('GET /master/settings', SAMPLE_SETTINGS)
      .on('PUT /master/settings', ({ body }: { body: unknown }) => body);
    const { element } = await render(MarketplaceControlPage);
    await vi.waitFor(() => expect(element.querySelector('[role=switch]')).not.toBeNull());
    element.querySelector<HTMLElement>('[role=switch]')!.click();
    await vi.waitFor(() => expect(element.textContent).toContain('Saved.'));
    expect(fakeApi().bodies('PUT /master/settings')[0]).toMatchObject({
      sellersAllowed: true,
      shippingFee: 79,
    });
    fakeApi().on('PUT /master/settings', refuse(400, 'Not allowed.'));
    element.querySelector<HTMLElement>('[role=switch]')!.click();
    await vi.waitFor(() => expect(element.textContent).toContain('Not allowed.'));
  });
});
