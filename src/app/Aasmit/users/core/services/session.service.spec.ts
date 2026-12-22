import { TestBed } from '@angular/core/testing';
import { TEST_USERS } from '../data/test-users.data';
import { SessionService } from './session.service';

describe('SessionService', () => {
  beforeEach(() => localStorage.clear());

  it('keeps a session for each role until that role signs out', () => {
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    TestBed.resetTestingModule();
    const service = TestBed.inject(SessionService);
    service.restore();
    expect(service.customerId()).toBe('sample-shopper');
    expect(service.sellerId()).toBe('meera-crafts');
    service.signOut('seller');
    expect(service.sessionOf('seller')).toBeNull();
    expect(service.customerId()).toBe('sample-shopper');
  });

  it('ignores a saved role that does not exist', () => {
    localStorage.setItem('aasmit.sessions', '{"king":{"name":"A","accountId":"1"}}');
    const service = TestBed.inject(SessionService);
    service.restore();
    expect(service.sessionOf('master')).toBeNull();
  });
});
