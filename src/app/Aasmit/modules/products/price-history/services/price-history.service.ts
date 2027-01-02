import { inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { PriceHistory, PricePoint } from '../models/price-history.model';

const isPast = ({ since }: PricePoint) => !since || Date.parse(since) <= Date.now();

/** Remembers every price change, so a discount can be trusted. */
@Injectable({ providedIn: 'root' })
export class PriceHistoryService {
  private readonly records = inject(LocalCollectionService).open<PriceHistory>('price-history', []);

  /** Prices until now, oldest first. Empty when the price never changed. */
  points(productId: string): PricePoint[] {
    const points = this.records.find(productId)?.points.filter(isPast) ?? [];
    return points.length > 1 ? points : [];
  }

  /** The normal price was changed. During a deal the new one counts after the deal. */
  change(productId: string, before: number, after: number): void {
    if (before === after) return;
    const points = this.records.find(productId)?.points ?? [{ price: before }];
    const last = points.at(-1)!;
    if (isPast(last)) this.save(productId, points, { price: after, since: now() });
    else this.save(productId, points.slice(0, -1), { ...last, price: after });
  }

  /** The normal price comes back by itself when the deal ends. */
  startDeal(productId: string, normal: number, deal: number, endsOn: string): void {
    const points = (this.records.find(productId)?.points ?? [{ price: normal }]).filter(isPast);
    this.save(productId, points, { price: deal, since: now() }, { price: normal, since: endsOn });
  }

  /** The deal was stopped early. */
  stopDeal(productId: string): void {
    const points = this.records.find(productId)?.points ?? [];
    const next = points.at(-1);
    if (!next || isPast(next)) return;
    this.save(productId, points.slice(0, -1), { ...next, since: now() });
  }

  private save(id: string, points: PricePoint[], ...added: PricePoint[]): void {
    this.records.save({ id, points: [...points, ...added] });
  }
}

function now(): string {
  return new Date().toISOString();
}
