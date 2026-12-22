import { TestBed } from '@angular/core/testing';
import { clickText, fill } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { VendorService } from '../../services/vendor.service';
import { VendorCompanyPage } from './vendor-company-page';

describe('VendorCompanyPage', () => {
  it('saves the company', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[4]);
    const fixture = TestBed.createComponent(VendorCompanyPage);
    await fixture.whenStable();
    fill(fixture.nativeElement, 'input', 'Shree Mills');
    clickText(fixture.nativeElement, 'Save vendor');
    expect(TestBed.inject(VendorService).vendorById('sample-vendor')?.name).toBe('Shree Mills');
  });
});
