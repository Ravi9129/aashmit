import { TestBed } from '@angular/core/testing';
import { TestUserService } from '@users/core/services/test-user.service';
import { StaffService } from './staff.service';

describe('StaffService', () => {
  it('gives a new member a sign-in, once for each email', () => {
    localStorage.clear();
    const service = TestBed.inject(StaffService);
    const details = { name: 'Asha', email: 'asha@aasmit.test', sections: ['/master/orders'] };
    expect(service.add(details)).toBeNull();
    expect(service.add(details)).toContain('already');
    expect(TestBed.inject(TestUserService).isTaken('master', 'asha@aasmit.test')).toBe(true);
  });
});
