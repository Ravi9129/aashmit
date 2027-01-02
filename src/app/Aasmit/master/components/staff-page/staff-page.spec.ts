import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { StaffPage } from './staff-page';

describe('StaffPage', () => {
  it('changes what a member may open', async () => {
    localStorage.clear();
    signInAs({ role: 'master' });
    const member = {
      accountId: 4,
      fullName: 'Asha',
      email: 'asha@aasmit.test',
      sections: ['orders', 'returns'],
      isActive: true,
    };
    fakeApi().on('GET /master/staff', [member]).on('PUT /master/staff/4', member);
    const { fixture, element } = await render(StaffPage);
    await vi.waitFor(() => expect(element.textContent).toContain('Orders, Returns'));
    clickText(element, 'Change access');
    await fixture.whenStable();
    clickText(element, 'Accounts');
    await fixture.whenStable();
    clickText(element, 'Save access');
    await vi.waitFor(() =>
      expect(fakeApi().bodies('PUT /master/staff/4')).toEqual([
        {
          fullName: 'Asha',
          sections: ['refunds', 'payouts', 'vendor-bills', 'cash-deposits', 'reports'],
          isActive: true,
        },
      ]),
    );
  });
});
