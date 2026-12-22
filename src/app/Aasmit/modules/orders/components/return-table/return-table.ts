import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { optionLabel } from '@shared/utils/product-variants';
import { ReturnRequest, ReturnStatusId } from '../../models/return-request.model';
import { ReturnRequestService } from '../../services/return-request.service';
import { ReturnStatus } from '../return-status/return-status';

/** Returns as rows, with the next step for the current area. */

@Component({
  selector: 'app-return-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, ReturnStatus],
  templateUrl: './return-table.html',
  styleUrl: './return-table.css',
})
export class ReturnTable {
  private readonly returnRequest = inject(ReturnRequestService);

  readonly requests = input.required<readonly ReturnRequest[]>();
  /** Steps this area may do. */
  readonly allowedSteps = input.required<readonly ReturnStatusId[]>();

  protected readonly optionLabel = optionLabel;
  protected readonly rejectingId = signal<string | null>(null);

  protected can(request: ReturnRequest, status: ReturnStatusId): boolean {
    return this.allowedSteps().includes(status) && this.returnRequest.canMove(request, status);
  }

  protected move(id: string, status: ReturnStatusId): void {
    this.returnRequest.setStatus(id, status);
  }

  protected reject(reason: string): void {
    this.returnRequest.setStatus(this.rejectingId()!, 'rejected', reason);
    this.rejectingId.set(null);
  }
}
