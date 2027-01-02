import { computed, inject, Injectable } from '@angular/core';
import { SessionService } from '@users/core/services/session.service';
import { MASTER_LINKS } from '../../data/master-navigation.data';

export const STAFF_PATH = '/master/staff';

/** Pages whose right has another name in the API. Staff access has none: it is for the owner. */
const OTHER_SECTIONS: Record<string, string> = {
  'return-reasons': 'returns',
  'delivery-staff': 'delivery-team',
};

/** Name of the right that opens a page of the master area. */
export function sectionOf(path: string): string {
  const page = path.replace('/master/', '');
  return OTHER_SECTIONS[page] ?? page;
}

/**
 * Which parts of the master area the signed-in person may open. This only hides pages: the
 * backend must check it on every request.
 */
@Injectable({ providedIn: 'root' })
export class MasterAccessService {
  private readonly sessionService = inject(SessionService);
  private readonly session = computed(() => this.sessionService.sessionOf('master'));

  readonly isOwner = computed(() => !!this.session()?.isOwner);
  readonly links = computed(() => MASTER_LINKS.filter(({ path }) => this.canOpen(path)));

  canOpen(url: string): boolean {
    const session = this.session();
    if (!session) return false;
    const address = url.split(/[?#]/)[0];
    const section = MASTER_LINKS.find(
      ({ path }) => path !== '/master' && (address === path || address.startsWith(`${path}/`)),
    );
    if (this.isOwner() || !section) return true;
    return session.sections.includes(sectionOf(section.path));
  }
}
