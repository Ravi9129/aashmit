import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { BulkRequest, BulkRequestDetails, BulkRequestStatus } from '../models/bulk-request.model';

/** Smaller orders go through the bag. */
export const MINIMUM_BULK_PIECES = 20;

@Injectable({ providedIn: 'root' })
export class BulkRequestService {
  private readonly records = inject(LocalCollectionService).open<BulkRequest>('bulk-requests', []);

  /** Newest first. */
  readonly requests = computed(() =>
    [...this.records.all()].sort((a, b) => b.requestedOn.localeCompare(a.requestedOn)),
  );

  send(details: BulkRequestDetails): void {
    this.records.save({
      ...details,
      id: createId('BULK'),
      status: 'new',
      requestedOn: new Date().toISOString(),
    });
  }

  setStatus(id: string, status: BulkRequestStatus): void {
    this.records.update(id, { status });
  }
}
