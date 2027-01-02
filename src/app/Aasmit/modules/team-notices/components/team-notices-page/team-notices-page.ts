import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { NOTICE_AUDIENCES } from '../../data/notice-audiences.data';
import { NoticeAudience, TeamNotice } from '../../models/team-notice.model';
import { TeamNoticeService } from '../../services/team-notice.service';

/** The master team writes news for the other teams. */
@Component({
  selector: 'app-team-notices-page',
  imports: [ConsolePage, DatePipe, EmptyState, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './team-notices-page.html',
  styleUrl: './team-notices-page.css',
})
export class TeamNoticesPage {
  private readonly teamNotice = inject(TeamNoticeService);
  protected readonly notices = this.teamNotice.list();
  protected readonly action = new ApiAction();
  protected readonly audiences = NOTICE_AUDIENCES;
  protected readonly form = inject(NonNullableFormBuilder).group({
    audience: ['everyone' as NoticeAudience],
    text: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(300)]],
  });

  protected labelOf(audience: NoticeAudience): string {
    return this.audiences.find(({ value }) => value === audience)!.label;
  }

  protected async send(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const isSent = await this.action.run(() => this.teamNotice.create(this.form.getRawValue()));
    if (isSent) this.form.reset();
    this.notices.reload();
  }

  protected async setActive(notice: TeamNotice, isActive: boolean): Promise<void> {
    await this.action.run(() => this.teamNotice.setActive(notice, isActive));
    this.notices.reload();
  }
}
