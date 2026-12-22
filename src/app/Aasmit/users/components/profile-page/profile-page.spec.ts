import { TestBed } from '@angular/core/testing';
import { clickText, fill } from '@shared/testing/render';
import { TEST_USERS } from '../../core/data/test-users.data';
import { SessionService } from '../../core/services/session.service';
import { CustomerService } from '../../services/customer.service';
import { ProfilePage } from './profile-page';

describe('ProfilePage', () => {
  it('saves the details of the signed-in shopper', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const fixture = TestBed.createComponent(ProfilePage);
    await fixture.whenStable();
    fill(fixture.nativeElement, 'input', 'Asha');
    clickText(fixture.nativeElement, 'Save details');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Saved.');
    expect(TestBed.inject(CustomerService).profile('sample-shopper').fullName).toBe('Asha');
  });
});
