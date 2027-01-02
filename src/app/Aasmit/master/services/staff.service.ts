import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { MasterAccessService } from '@master/core/services/master-access.service';
import { StaffDetails, StaffMember } from '../models/staff-member.model';

const PATH = '/master/staff';

/** Staff of the master team. Only the owner may use it. */
@Injectable({ providedIn: 'root' })
export class StaffService {
  private readonly api = inject(ApiClient);
  private readonly access = inject(MasterAccessService);

  readonly staff = this.api.load<StaffMember[]>(
    () => (this.access.isOwner() ? PATH : undefined),
    [],
  );

  async add(details: StaffDetails): Promise<void> {
    await this.api.send(this.api.post(PATH, details));
    this.staff.reload();
  }

  async change({ accountId, fullName, sections, isActive }: StaffMember): Promise<void> {
    await this.api.send(this.api.put(`${PATH}/${accountId}`, { fullName, sections, isActive }));
    this.staff.reload();
  }
}
