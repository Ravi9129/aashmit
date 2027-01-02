import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { sectionOf } from '@master/core/services/master-access.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { MASTER_LINKS } from '../../data/master-navigation.data';
import { StaffDetails, StaffMember } from '../../models/staff-member.model';
import { StaffService } from '../../services/staff.service';
import { StaffForm } from '../staff-form/staff-form';
import { StaffSections } from '../staff-sections/staff-sections';

/** Staff and what each of them may open. Only the owner sees this page. */

@Component({
  selector: 'app-staff-page',
  imports: [ConsolePage, EmptyState, StaffForm, StaffSections, ToggleField],
  templateUrl: './staff-page.html',
  styleUrl: './staff-page.css',
})
export class StaffPage {
  private readonly staffService = inject(StaffService);

  protected readonly staff = this.staffService.staff;
  protected readonly editingId = signal<number | null>(null);
  protected readonly problem = signal('');

  protected sectionNames({ sections }: StaffMember): string {
    return MASTER_LINKS.filter(({ path }) => sections.includes(sectionOf(path)))
      .map(({ label }) => label)
      .join(', ');
  }

  protected async add(details: StaffDetails): Promise<void> {
    await this.run(() => this.staffService.add(details));
  }

  protected async saveSections(member: StaffMember, sections: string[]): Promise<void> {
    await this.run(async () => {
      await this.staffService.change({ ...member, sections });
      this.editingId.set(null);
    });
  }

  protected async setActive(member: StaffMember, isActive: boolean): Promise<void> {
    await this.run(() => this.staffService.change({ ...member, isActive }));
  }

  private async run(work: () => Promise<void>): Promise<void> {
    this.problem.set('');
    try {
      await work();
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
      this.staff.reload();
    }
  }
}
