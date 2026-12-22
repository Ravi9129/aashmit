import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { VendorLayout } from './vendor-layout';

describe('VendorLayout', () => {
  it('signs out', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[4]);
    const { element } = await render(VendorLayout);
    clickText(element, 'Sign out');
    expect(TestBed.inject(SessionService).sessionOf('vendor')).toBeNull();
  });
});
