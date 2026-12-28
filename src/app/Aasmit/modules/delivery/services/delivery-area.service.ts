import { inject, Injectable } from '@angular/core';
import { deliver } from '@modules/orders/testing/sample-order';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { addDays } from '@shared/utils/dates';
import { SAMPLE_DELIVERY_AREAS } from '../data/delivery-areas.data';
import { DeliveryArea } from '../models/delivery-area.model';

/** Time to pack an order before the courier takes it. */
const PACKING_DAYS = 1;

export type DeliveryCheck =
  { arrivesOn: Date; problem?: never } | { problem: string; arrivesOn?: never };

/** Where Aasmit delivers and how long it takes. */
@Injectable({ providedIn: 'root' })
export class DeliveryAreaService {
  private readonly records = inject(LocalCollectionService).open<DeliveryArea>(
    'delivery-areas',
    SAMPLE_DELIVERY_AREAS,
  );
  readonly areas = this.records.all;

  /** The area with the longest matching digits decides. */
  check(pinCode: string, from = new Date()): DeliveryCheck {
    if (!/^[1-9]\d{5}$/.test(pinCode)) return { problem: 'Enter a PIN code of 6 digits.' };
    const [area] = this.areas()
      .filter(({ pinPrefix }) => pinCode.startsWith(pinPrefix))
      .sort((a, b) => b.pinPrefix.length - a.pinPrefix.length);
    if (!area?.isActive) return { problem: `We do not deliver to ${pinCode} yet.` };
    return { arrivesOn: addDays(from.toISOString(), PACKING_DAYS + area.days) };
  }

  /** Adds an area, or replaces the one with the same digits. */
  save(name: string, pinPrefix: string, days: number): void {
    const existing = this.areas().find((area) => area.pinPrefix === pinPrefix);
    const id = existing?.id ?? createId('AREA');
    this.records.save({ id, name, pinPrefix, days, isActive: true });
  }

  setActive(id: string, isActive: boolean): void {
    this.records.update(id, { isActive });
  }
}
