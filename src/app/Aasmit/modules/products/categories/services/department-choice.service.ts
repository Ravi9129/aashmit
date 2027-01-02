import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { DepartmentChoice } from '@seller/models/department-choice.model';

/** Every department that is on, also those without products yet. */
@Injectable({ providedIn: 'root' })
export class DepartmentChoiceService {
  private readonly api = inject(ApiClient);

  list(): ApiData<DepartmentChoice[]> {
    return this.api.load<DepartmentChoice[]>(() => '/store/departments/all', []);
  }
}
