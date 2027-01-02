import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { optionLabel } from '@shared/utils/product-variants';
import { ReturnStatusId } from '../../models/return-request.model';
import { ReturnStep, TeamReturn } from '../../models/team-return.model';
import { TeamScope } from '../../models/team-scope.model';
import { ReturnRequestService } from '../../services/return-request.service';
import { ReturnCheckForm } from '../return-check-form/return-check-form';
import { ReturnStatus } from '../return-status/return-status';

@Component({
  selector: 'app-return-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, ReturnCheckForm, ReturnStatus],
  templateUrl: './return-table.html',
  styleUrl: './return-table.css',
})
export class ReturnTable {
  private readonly returnRequest = inject(ReturnRequestService);

  readonly returns = input.required<readonly TeamReturn[]>();
  readonly scope = input.required<TeamScope>();
  /** After a step. */
  readonly changed = output<void>();

  protected readonly action = new ApiAction();
  protected readonly optionLabel = optionLabel;
  protected readonly rejectingId = signal<string | null>(null);
  /** The return whose parcel is being checked. */
  protected readonly checkingId = signal<string | null>(null);
  protected readonly checked = computed(() =>
    this.returns().find(({ request }) => request.id === this.checkingId()),
  );

  protected can({ nextStatuses }: TeamReturn, status: ReturnStatusId): boolean {
    return nextStatuses.includes(status);
  }

  protected async move(id: string, step: ReturnStep): Promise<void> {
    const isSaved = await this.action.run(() => this.returnRequest.move(this.scope(), id, step));
    if (!isSaved) return;
    this.checkingId.set(null);
    this.changed.emit();
  }

  protected async reject(reason: string): Promise<void> {
    await this.move(this.rejectingId()!, { status: 'rejected', reason });
    this.rejectingId.set(null);
  }
}
