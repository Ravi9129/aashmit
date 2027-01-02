import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_SETTINGS } from '@master/testing/sample-settings';
import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { StoreLayout } from './store-layout';

describe('StoreLayout', () => {
  it('wraps every page in the navbar and footer', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/settings', SAMPLE_SETTINGS);
    stubDialog();
    const { element } = await render(StoreLayout);
    expect(element.querySelector('app-navbar')).not.toBeNull();
    expect(element.querySelector('main router-outlet')).not.toBeNull();
    expect(element.querySelector('app-footer')).not.toBeNull();
    expect(element.textContent).toContain('Free shipping on orders above ₹999');
  });
});
