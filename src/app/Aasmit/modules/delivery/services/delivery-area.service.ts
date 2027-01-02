import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { DeliveryArea } from '../models/delivery-area.model';

/** Where Aasmit delivers and how long it takes, for the delivery team and the master team. */
@Injectable({ providedIn: 'root' })
export class DeliveryAreaService {
  private readonly api = inject(ApiClient);

  list(path: () => string): ApiData<DeliveryArea[]> {
    return this.api.load<DeliveryArea[]>(path, []);
  }

  /** Changes the area with the same digits, or adds a new one. */
  async save(
    path: string,
    areas: readonly DeliveryArea[],
    details: Pick<DeliveryArea, 'name' | 'pinPrefix' | 'days'>,
  ): Promise<void> {
    const existing = areas.find(({ pinPrefix }) => pinPrefix === details.pinPrefix);
    await (existing
      ? this.change(path, { ...existing, ...details, isActive: true })
      : this.api.send(this.api.post(path, details)));
  }

  async change(
    path: string,
    { deliveryAreaId, name, days, isActive }: DeliveryArea,
  ): Promise<void> {
    await this.api.send(this.api.put(`${path}/${deliveryAreaId}`, { name, days, isActive }));
  }
}
