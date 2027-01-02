import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { MasterAccessService } from '@master/core/services/master-access.service';
import { DeliveryMember } from '../models/delivery-member.model';

const PATH = '/master/delivery-team';

/** Sign-ins of the delivery team. The master team adds them and switches them off. */
@Injectable({ providedIn: 'root' })
export class DeliveryTeamService {
  private readonly api = inject(ApiClient);
  private readonly access = inject(MasterAccessService);

  readonly members = this.api.load<DeliveryMember[]>(
    () => (this.access.canOpen('/master/delivery-staff') ? PATH : undefined),
    [],
  );

  async add(details: Pick<DeliveryMember, 'fullName' | 'email'>): Promise<void> {
    await this.api.send(this.api.post(PATH, details));
    this.members.reload();
  }

  async change({ accountId, fullName, isActive }: DeliveryMember): Promise<void> {
    await this.api.send(this.api.put(`${PATH}/${accountId}`, { fullName, isActive }));
    this.members.reload();
  }
}
