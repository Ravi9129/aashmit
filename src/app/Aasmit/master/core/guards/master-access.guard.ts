import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { MasterAccessService } from '../services/master-access.service';

/** Sends staff back to the overview when they may not open a page. */
export const masterAccessGuard: CanActivateChildFn = (_route, state) =>
  inject(MasterAccessService).canOpen(state.url) || inject(Router).createUrlTree(['/master']);
