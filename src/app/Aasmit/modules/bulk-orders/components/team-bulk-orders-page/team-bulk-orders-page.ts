import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { BadgeTone } from '@shared/models/badge.model';
import { BulkRequestStatus } from '../../models/bulk-request.model';
import { BulkRequestService } from '../../services/bulk-request.service';

const STATUS: Record<BulkRequestStatus, { label: string; tone: BadgeTone }> = {
  new: { label: 'New', tone: 'waiting' },
  contacted: { label: 'Called', tone: 'neutral' },
  closed: { label: 'Closed', tone: 'good' },
};

/** Requests for many pieces, for the master team to call back. */
@Component({
  selector: 'app-team-bulk-orders-page',
  imports: [ConsolePage, DatePipe, EmptyState, StatusBadge],
  templateUrl: './team-bulk-orders-page.html',
  styleUrl: './team-bulk-orders-page.css',
})
export class TeamBulkOrdersPage {
  private readonly bulkRequest = inject(BulkRequestService);
  protected readonly requests = this.bulkRequest.list();
  protected readonly action = new ApiAction();
  protected readonly status = STATUS;

  protected async setStatus(id: number, status: BulkRequestStatus): Promise<void> {
    await this.action.run(() => this.bulkRequest.setStatus(id, status));
    this.requests.reload();
  }
}
