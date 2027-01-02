import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { DeliveryStaffPage } from './delivery-staff-page';

describe('DeliveryStaffPage', () => {
  it('adds people and switches them off', async () => {
    localStorage.clear();
    signInAs({ role: 'master' });
    const member = { accountId: 9, fullName: 'Ravi', email: 'ravi@aasmit.test', isActive: true };
    fakeApi()
      .on('GET /master/delivery-team', [member])
      .on('PUT /master/delivery-team/9', { ...member, isActive: false })
      .on('POST /master/delivery-team', refuse(409, 'This email already has an account.'));
    const { element } = await render(DeliveryStaffPage);
    await vi.waitFor(() => expect(element.textContent).toContain('Ravi'));
    element.querySelector<HTMLElement>('[role=switch]')!.click();
    await vi.waitFor(() =>
      expect(fakeApi().bodies('PUT /master/delivery-team/9')).toEqual([
        { fullName: 'Ravi', isActive: false },
      ]),
    );
    fill(element, 'form input', 'Asha');
    fill(element, 'input[type=email]', 'ravi@aasmit.test');
    clickText(element, 'Add person');
    await vi.waitFor(() => expect(element.textContent).toContain('already has an account'));
  });
});
