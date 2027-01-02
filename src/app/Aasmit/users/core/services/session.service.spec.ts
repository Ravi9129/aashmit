import { TestBed } from '@angular/core/testing';
import { fakeApi } from '@shared/testing/fake-api';
import { signInAs } from '@shared/testing/sign-in-as';
import { AuthService } from './auth.service';
import { SessionService } from './session.service';

describe('SessionService', () => {
  beforeEach(() => localStorage.clear());

  it('keeps a session for each role until that role signs out', async () => {
    signInAs({ role: 'customer', accountId: '5' });
    signInAs({ role: 'seller', accountId: '7' });
    TestBed.resetTestingModule();
    const service = TestBed.inject(SessionService);
    expect(service.customerId()).toBe('');
    service.restore();
    expect([service.customerId(), service.sellerId()]).toEqual(['5', '7']);

    fakeApi().on('POST /auth/sign-out');
    await TestBed.inject(AuthService).signOut('seller');
    expect(service.sessionOf('seller')).toBeNull();
    expect(service.customerId()).toBe('5');
    expect(fakeApi().bodies('POST /auth/sign-out')).toEqual([{ refreshToken: 'seller-refresh' }]);
  });

  it('ignores a damaged sign-in', () => {
    localStorage.setItem('aasmit.sign-in.master', '{"account":{"fullName":"A"}}');
    const service = TestBed.inject(SessionService);
    service.restore();
    expect(service.sessionOf('master')).toBeNull();
  });
});
