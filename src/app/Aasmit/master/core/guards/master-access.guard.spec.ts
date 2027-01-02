import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { masterAccessGuard } from './master-access.guard';
import { signInAs } from '@shared/testing/sign-in-as';

describe('masterAccessGuard', () => {
  it('keeps staff out of pages they may not open', async () => {
    localStorage.clear();
    signInAs({
      role: 'master',
      name: 'M',
      isOwner: false,
      sections: ['orders'],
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
