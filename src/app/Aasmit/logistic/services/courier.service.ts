import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { SAMPLE_COURIERS } from '../data/couriers.data';
import { Courier } from '../models/courier.model';

@Injectable({ providedIn: 'root' })
export class CourierService {
  private readonly records = inject(LocalCollectionService).open<Courier>(
    'couriers',
    SAMPLE_COURIERS,
  );

  readonly couriers = this.records.all;
  readonly activeCouriers = computed(() => this.couriers().filter(({ isActive }) => isActive));

  add(name: string, phone: string): void {
    this.records.save({ id: createId('COU'), name, phone, isActive: true });
  }

  setActive(id: string, isActive: boolean): void {
    this.records.update(id, { isActive });
  }
}
