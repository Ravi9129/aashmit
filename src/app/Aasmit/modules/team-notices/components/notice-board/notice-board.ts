import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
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

  protected readonly notices = computed(() => {
    const session = this.session();
    return session ? this.teamNotice.openNotices(session) : [];
  });

  protected close(id: string): void {
    this.teamNotice.close(id, this.session()!);
  }
}
