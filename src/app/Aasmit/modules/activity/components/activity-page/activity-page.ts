import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ActivityLogService } from '../../services/activity-log.service';

/** Who changed what, for the owner of the store. */
@Component({
  selector: 'app-activity-page',
  imports: [ConsolePage, DatePipe, EmptyState],
  templateUrl: './activity-page.html',
  styleUrl: './activity-page.css',
})
export class ActivityPage {
  private readonly activityLog = inject(ActivityLogService);
  protected readonly area = signal('');
  protected readonly areas = computed(() =>
    [...new Set(this.activityLog.activities().map((activity) => activity.area))].sort(),
  );
  protected readonly activities = computed(() =>
    this.activityLog
      .activities()
      .filter((activity) => !this.area() || activity.area === this.area()),
  );
}
