import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { SessionService } from '@users/core/services/session.service';
import { masterAccessGuard } from './master-access.guard';

describe('masterAccessGuard', () => {
  it('keeps staff out of pages they may not open', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({
      role: 'master',
      name: 'M',
      accountId: 'sample-staff',
    });
    const router = TestBed.inject(Router);
    router.resetConfig([
      {
        path: 'master',
        canActivateChild: [masterAccessGuard],
        children: [
          { path: '', children: [] },
          { path: 'orders', children: [] },
          { path: 'payouts', children: [] },
        ],
      },
    ]);
    await router.navigateByUrl('/master/payouts');
    expect(router.url).toBe('/master');
    await router.navigateByUrl('/master/orders');
    expect(router.url).toBe('/master/orders');
  });
});
