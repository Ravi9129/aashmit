import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { Subscriber } from '../models/subscriber.model';

/** People who asked for news by email. Nothing is sent until an email service is connected. */
@Injectable({ providedIn: 'root' })
export class NewsletterService {
  private readonly records = inject(LocalCollectionService).open<Subscriber>('newsletter', []);

  /** Newest first. */
  readonly subscribers = computed(() =>
    [...this.records.all()].sort((a, b) => b.subscribedOn.localeCompare(a.subscribedOn)),
  );

  subscribe(email: string): void {
    const id = email.trim().toLowerCase();
    if (!this.records.find(id)) {
      this.records.save({ id, subscribedOn: new Date().toISOString() });
    }
  }

  unsubscribe(email: string): void {
    this.records.remove(email.trim().toLowerCase());
  }
}
