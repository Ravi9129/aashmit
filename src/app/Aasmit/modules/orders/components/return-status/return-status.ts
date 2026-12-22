import { Component, computed, input } from '@angular/core';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { RETURN_STATUS_LABELS } from '../../data/order-status.data';
import { ReturnStatusId } from '../../models/return-request.model';

/** Status of a return as a coloured label. */

@Component({
  selector: 'app-return-status',
  imports: [StatusBadge],
  templateUrl: './return-status.html',
  styleUrl: './return-status.css',
})
export class ReturnStatus {
  readonly status = input.required<ReturnStatusId>();
  protected readonly item = computed(() => RETURN_STATUS_LABELS[this.status()]);
}
