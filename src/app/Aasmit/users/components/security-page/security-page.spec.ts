import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { SecurityPage } from './security-page';

describe('SecurityPage', () => {
  it('asks for the password before it closes the account', async () => {
    localStorage.clear();
    signInAs({ role: 'customer' });
    fakeApi().on('POST /customer/account/close', refuse(400, 'An order is still on its way.'));
    const { fixture, element } = await render(SecurityPage);
    clickText(element, 'Close account');
    await fixture.whenStable();
    clickText(element, 'Yes, close it for good');
    expect(fakeApi().bodies('POST /customer/account/close')).toEqual([]);
    fill(element, '[aria-labelledby=close-heading] input', 'my-password');
    clickText(element, 'Yes, close it for good');
    await vi.waitFor(() => expect(element.textContent).toContain('still on its way'));
    expect(fakeApi().bodies('POST /customer/account/close')).toEqual([{ password: 'my-password' }]);
  });
});
