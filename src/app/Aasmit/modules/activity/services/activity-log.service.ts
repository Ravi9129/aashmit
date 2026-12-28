import { computed, inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  CollectionChange,
  LocalCollectionService,
} from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { SessionService } from '@users/core/services/session.service';
import { ACTIVITY_AREAS } from '../data/activity-areas.data';
import { Activity } from '../models/activity.model';

const MAX_ENTRIES = 300;
const LONGEST_VALUE = 60;

/** Remembers who changed what in the master area. The backend must keep the real log later. */
@Injectable({ providedIn: 'root' })
export class ActivityLogService {
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);
  private readonly collections = inject(LocalCollectionService);
  private readonly records = this.collections.open<Activity>('activity', []);

  /** Newest first. */
  readonly activities = computed(() =>
    [...this.records.all()].sort((a, b) => b.on.localeCompare(a.on)),
  );

  /** Returns a function that stops the recording. */
  startRecording(): () => void {
    return this.collections.onChange((change) => this.record(change));
  }

  private record({ collection, id, before, after }: CollectionChange): void {
    const area = ACTIVITY_AREAS[collection];
    const person = this.session.sessionOf('master')?.name;
    if (!area || !person || !this.router.url.startsWith('/master')) return;
    this.records.save({
      id: createId('ACT'),
      person,
      area,
      recordId: id,
      change: this.describe(before, after),
      on: new Date().toISOString(),
    });
    this.activities()
      .slice(MAX_ENTRIES)
      .forEach((activity) => this.records.remove(activity.id));
  }

  private describe(before: object | undefined, after: object | null): string {
    if (!after) return 'Deleted';
    if (!before) return 'Added';
    const earlier = before as Record<string, unknown>;
    const changes = Object.entries(after).filter(
      ([key, value]) => JSON.stringify(value) !== JSON.stringify(earlier[key]),
    );
    return (
      changes
        .map(([key, value]) =>
          typeof value === 'object' ? key : `${key}: ${String(value).slice(0, LONGEST_VALUE)}`,
        )
        .join(', ') || 'Saved again'
    );
  }
}
