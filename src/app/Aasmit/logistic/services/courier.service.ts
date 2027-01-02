import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { Courier } from '../models/courier.model';

const PATH = '/logistic/couriers';

/** Courier companies that take the parcels. */
@Injectable({ providedIn: 'root' })
export class CourierService {
  private readonly api = inject(ApiClient);

  /** `undefined` loads nothing. */
  list(scope: () => TeamScope | undefined = () => 'delivery'): ApiData<Courier[]> {
    return this.api.load<Courier[]>(() => {
      const wanted = scope();
      return wanted && (wanted === 'all' ? '/master/couriers' : PATH);
    }, []);
  }

  async add(name: string, phone: string): Promise<void> {
    await this.api.send(this.api.post(PATH, { name, phone, isActive: true }));
  }

  async setActive({ courierId, name, phone }: Courier, isActive: boolean): Promise<void> {
    await this.api.send(this.api.put(`${PATH}/${courierId}`, { name, phone, isActive }));
  }
}
