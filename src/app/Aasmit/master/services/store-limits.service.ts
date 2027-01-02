import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { StoreLimits } from '../models/store-limits.model';

const PATH = '/master/limits';

/** Every limit, for the master team. */
@Injectable({ providedIn: 'root' })
export class StoreLimitsService {
  private readonly api = inject(ApiClient);

  limits(): ApiData<StoreLimits | null> {
    return this.api.load<StoreLimits | null>(() => PATH, null);
  }

  async save(limits: StoreLimits): Promise<void> {
    await this.api.send(this.api.put(PATH, limits));
  }
}
