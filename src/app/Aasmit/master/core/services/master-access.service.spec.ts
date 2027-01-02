import { TestBed } from '@angular/core/testing';
import { signInAs } from '@shared/testing/sign-in-as';
import { MASTER_LINKS } from '../../data/master-navigation.data';
import { MasterAccessService } from './master-access.service';

describe('MasterAccessService', () => {
  beforeEach(() => localStorage.clear());

  it('opens everything for the owner', () => {
    signInAs({ role: 'master' });
    expect(TestBed.inject(MasterAccessService).links().length).toBe(MASTER_LINKS.length);
  });

  it('opens only the chosen parts for staff', () => {
    signInAs({ role: 'master', isOwner: false, sections: ['returns', 'vendor-bills'] });
    const access = TestBed.inject(MasterAccessService);
    expect(access.canOpen('/master')).toBe(true);
    expect(access.canOpen('/master/returns/3')).toBe(true);
    expect(access.canOpen('/master/return-reasons')).toBe(true);
    expect(access.canOpen('/master/vendor-bills')).toBe(true);
    expect(access.canOpen('/master/vendors')).toBe(false);
    expect(access.canOpen('/master/staff')).toBe(false);
  });
});
