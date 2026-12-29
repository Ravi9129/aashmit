import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { Session } from '@users/core/models/session.model';
import { TeamNotice, TeamNoticeDetails } from '../models/team-notice.model';

/** News for sellers, vendors and the delivery team. */
@Injectable({ providedIn: 'root' })
export class TeamNoticeService {
  private readonly records = inject(LocalCollectionService).open<TeamNotice>('team-notices', []);

  /** Newest first. */
  readonly notices = computed(() =>
    [...this.records.all()].sort((a, b) => b.createdOn.localeCompare(a.createdOn)),
  );

  /** What an account still has to read. */
  openNotices({ role, accountId }: Session): TeamNotice[] {
    return this.notices().filter(
      ({ isActive, audience, closedBy }) =>
        isActive &&
        (audience === 'everyone' || audience === role) &&
        !closedBy.includes(`${role}/${accountId}`),
    );
  }

  create({ audience, text }: TeamNoticeDetails): void {
    this.records.save({
      id: createId('NEWS'),
      audience,
      text: text.trim(),
      isActive: true,
      createdOn: new Date().toISOString(),
      closedBy: [],
    });
  }

  setActive(id: string, isActive: boolean): void {
    this.records.update(id, { isActive });
  }

  close(id: string, { role, accountId }: Session): void {
    const notice = this.records.find(id);
    if (!notice) return;
    this.records.update(id, { closedBy: [...notice.closedBy, `${role}/${accountId}`] });
  }
}
