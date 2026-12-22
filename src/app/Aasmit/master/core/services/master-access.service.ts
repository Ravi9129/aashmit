import { computed, inject, Injectable } from '@angular/core';
import { SessionService } from '@users/core/services/session.service';
import { MASTER_LINKS } from '../../data/master-navigation.data';
import { StaffService } from '../../services/staff.service';

/** Account of the owner, who can open everything. */
export const OWNER_ACCOUNT_ID = 'master';
export const STAFF_PATH = '/master/staff';

/**
 * Which parts of the master area the signed-in person may open. This only hides pages: the
 * backend must check it on every request.
 */
@Injectable({ providedIn: 'root' })
export class MasterAccessService {
  private readonly sessionService = inject(SessionService);
  private readonly session = computed(() => this.sessionService.sessionOf('master'));
  private readonly staff = inject(StaffService);

  readonly isOwner = computed(() => this.session()?.accountId === OWNER_ACCOUNT_ID);
  readonly links = computed(() => MASTER_LINKS.filter(({ path }) => this.canOpen(path)));

  canOpen(url: string): boolean {
    const session = this.session();
    if (!session) return false;
    const address = url.split(/[?#]/)[0];
    const section = MASTER_LINKS.find(
      ({ path }) => path !== '/master' && (address === path || address.startsWith(`${path}/`)),
    );
    if (this.isOwner() || !section) return true;
    const member = this.staff.memberById(session.accountId);
    return (
      !!member?.isActive && section.path !== STAFF_PATH && member.sections.includes(section.path)
    );
  }
}
