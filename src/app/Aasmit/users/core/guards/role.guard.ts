import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from '../models/session.model';
import { signInPath } from '../utils/account-paths';
import { SessionService } from '../services/session.service';

/** Sends anyone without the role to the sign-in page of that role, and back here afterwards. */
export function roleGuard(role: UserRole): CanActivateFn {
  return (_route, state) => {
    const session = inject(SessionService);
    const router = inject(Router);
    // These pages are rendered only in the browser, where the sign-in is kept.
    session.restore();
    return (
      !!session.sessionOf(role) ||
      router.createUrlTree([signInPath(role)], { queryParams: { returnUrl: state.url } })
    );
  };
}
