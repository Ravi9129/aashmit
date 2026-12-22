import { TestBed } from '@angular/core/testing';
import { TEST_PASSWORD } from '../data/test-users.data';
import { TestUserService } from './test-user.service';

describe('TestUserService', () => {
  it('needs the right role, email and password', () => {
    localStorage.clear();
    const service = TestBed.inject(TestUserService);
    expect(service.find('master', ' Master@aasmit.test ', TEST_PASSWORD)?.role).toBe('master');
    expect(service.find('master', 'master@aasmit.test', 'wrong')).toBeUndefined();
    expect(service.find('customer', 'master@aasmit.test', TEST_PASSWORD)).toBeUndefined();
  });

  it('allows one email once for each role', () => {
    localStorage.clear();
    const service = TestBed.inject(TestUserService);
    const session = { role: 'customer', name: 'M', accountId: 'c' } as const;
    expect(service.add(session, 'seller@aasmit.test', 'long-enough')).toBe(true);
    expect(service.add(session, 'SELLER@aasmit.test', 'long-enough')).toBe(false);
    expect(service.find('customer', 'seller@aasmit.test', 'long-enough')?.accountId).toBe('c');
  });
});
