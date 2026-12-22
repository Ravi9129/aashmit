import { inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { TestUserService } from '@users/core/services/test-user.service';
import { SAMPLE_STAFF } from '../data/staff.data';
import { StaffDetails, StaffMember } from '../models/staff-member.model';

@Injectable({ providedIn: 'root' })
export class StaffService {
  private readonly testUser = inject(TestUserService);
  private readonly records = inject(LocalCollectionService).open<StaffMember>(
    'staff',
    SAMPLE_STAFF,
  );

  readonly staff = this.records.all;

  memberById(id: string): StaffMember | undefined {
    return this.records.find(id);
  }

  /** Returns a problem, or null when the member was added. */
  add(details: StaffDetails): string | null {
    if (this.testUser.isTaken('master', details.email)) return 'This email already has an account.';
    const id = createId('STAFF');
    this.records.save({ ...details, id, isActive: true });
    this.testUser.add({ role: 'master', name: details.name, accountId: id }, details.email);
    return null;
  }

  setSections(id: string, sections: string[]): void {
    this.records.update(id, { sections });
  }

  setActive(id: string, isActive: boolean): void {
    this.records.update(id, { isActive });
  }
}
