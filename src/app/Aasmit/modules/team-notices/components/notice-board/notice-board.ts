import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { Session } from '@users/core/models/session.model';
import { TeamNoticeService } from '../../services/team-notice.service';

/** News on top of the pages of a team. Each account can close it. */
@Component({
  selector: 'app-notice-board',
  imports: [DatePipe],
  templateUrl: './notice-board.html',
  styleUrl: './notice-board.css',
})
export class NoticeBoard {
  private readonly teamNotice = inject(TeamNoticeService);

  readonly session = input.required<Session | null>();
  protected readonly notices = this.teamNotice.openNotices(() => this.session()?.role);
  private readonly action = new ApiAction();

  protected async close(teamNoticeId: number): Promise<void> {
    await this.action.run(() => this.teamNotice.close(this.session()!.role, teamNoticeId));
    this.notices.reload();
  }
}
