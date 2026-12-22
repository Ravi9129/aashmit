import { TestBed } from '@angular/core/testing';
import { SessionService } from '@users/core/services/session.service';
import { MASTER_LINKS } from '../../data/master-navigation.data';
import { StaffService } from '../../services/staff.service';
import { MasterAccessService } from './master-access.service';

describe('MasterAccessService', () => {
  const signIn = (accountId: string) => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'master', name: 'M', accountId });
    return TestBed.inject(MasterAccessService);
  };

  it('opens everything for the owner', () => {
    expect(signIn('master').links().length).toBe(MASTER_LINKS.length);
  });

  it('opens only the chosen parts for staff', () => {
    const access = signIn('sample-staff');
    expect(access.canOpen('/master')).toBe(true);
    expect(access.canOpen('/master/orders/AAS-1')).toBe(true);
    expect(access.canOpen('/master/payouts')).toBe(false);
    expect(access.canOpen('/master/staff')).toBe(false);
    TestBed.inject(StaffService).setActive('sample-staff', false);
    expect(access.canOpen('/master/orders')).toBe(false);
  });
});
