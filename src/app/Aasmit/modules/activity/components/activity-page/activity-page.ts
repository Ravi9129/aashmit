import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { ActivityLogService } from '../../services/activity-log.service';

/** Who changed what, for the owner of the store. */
@Component({
  selector: 'app-activity-page',
  imports: [ConsolePage, DatePipe, EmptyState, Pager],
  templateUrl: './activity-page.html',
  styleUrl: './activity-page.css',
})
export class ActivityPage {
  private readonly activityLog = inject(ActivityLogService);

  protected readonly pageSize = 50;
  protected readonly page = signal(1);
  protected readonly area = signal('');
  protected readonly areas = this.activityLog.areas();
  protected readonly activities = this.activityLog.activities(() => ({
    area: this.area() || undefined,
    page: this.page(),
    pageSize: this.pageSize,
  }));

  protected choose(area: string): void {
    this.area.set(area);
    this.page.set(1);
  }
}
