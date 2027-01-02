import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { UserRole } from '@users/core/models/session.model';
import { TeamNotice, TeamNoticeDetails } from '../models/team-notice.model';

const PATH = '/master/notices';

/** News from the master team for sellers, vendors and the delivery team. */
@Injectable({ providedIn: 'root' })
export class TeamNoticeService {
  private readonly api = inject(ApiClient);

  /** What this person has not closed yet. */
  openNotices(role: () => UserRole | undefined): ApiData<TeamNotice[]> {
    return this.api.load<TeamNotice[]>(() => {
      const wanted = role();
      return wanted && { path: '/team/notices', role: wanted };
    }, []);
  }

  close(role: UserRole, teamNoticeId: number): Promise<void> {
    return this.api.send(this.api.postAs(role, `/team/notices/${teamNoticeId}/close`, {}));
  }

  /** Every notice, newest first, for the master team. */
  list(): ApiData<TeamNotice[]> {
    return this.api.load<TeamNotice[]>(() => PATH, []);
  }

  create({ audience, text }: TeamNoticeDetails): Promise<void> {
    return this.api.send(this.api.post(PATH, { audience, text: text.trim(), isActive: true }));
  }

  setActive({ teamNoticeId, audience, text }: TeamNotice, isActive: boolean): Promise<void> {
    return this.api.send(this.api.put(`${PATH}/${teamNoticeId}`, { audience, text, isActive }));
  }
}
