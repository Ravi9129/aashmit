import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { TEST_USERS } from '../data/test-users.data';
import { SessionService } from '../services/session.service';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
  it('sends each role to its own sign-in page', async () => {
    localStorage.clear();
    const router = TestBed.inject(Router);
    router.resetConfig([
      { path: 'orders', canActivate: [roleGuard('customer')], children: [] },
      { path: 'sign-in', children: [] },
      { path: 'master/sign-in', children: [] },
      { path: 'master', canActivate: [roleGuard('master')], children: [] },
    ]);
    await router.navigateByUrl('/orders');
    expect(router.url).toBe('/sign-in?returnUrl=%2Forders');
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    await router.navigateByUrl('/master');
    expect(router.url).toBe('/master/sign-in?returnUrl=%2Fmaster');
    TestBed.inject(SessionService).signIn(TEST_USERS[1]);
    await router.navigateByUrl('/master');
    expect(router.url).toBe('/master');
    await router.navigateByUrl('/orders');
    expect(router.url).toBe('/orders');
  });
});
