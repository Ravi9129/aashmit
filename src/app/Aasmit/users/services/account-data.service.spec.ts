import { TestBed } from '@angular/core/testing';
import { fakeApi, refuse } from '@shared/testing/fake-api';
import { signInAs } from '@shared/testing/sign-in-as';
import { SessionService } from '../core/services/session.service';
import { AccountDataService } from './account-data.service';

describe('AccountDataService', () => {
  it('signs out only when the account is really closed', async () => {
    localStorage.clear();
    signInAs({ role: 'customer', accountId: '5' });
    const service = TestBed.inject(AccountDataService);
    const session = TestBed.inject(SessionService);
    fakeApi().on('POST /customer/account/close', refuse(400, 'The password is wrong.'));
    await expect(service.close('no')).rejects.toBeDefined();
    expect(session.customerId()).toBe('5');
    fakeApi().on('POST /customer/account/close');
    await service.close('right');
    expect(session.customerId()).toBe('');
  });
});
