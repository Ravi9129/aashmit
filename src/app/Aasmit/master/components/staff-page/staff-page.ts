import { Component, inject, signal } from '@angular/core';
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
  protected readonly editingId = signal<string | null>(null);
  protected readonly problem = signal<string | null>(null);

  protected sectionNames(member: StaffMember): string {
    return MASTER_LINKS.filter(({ path }) => member.sections.includes(path))
      .map(({ label }) => label)
      .join(', ');
  }

  protected add(details: StaffDetails): void {
    this.problem.set(this.staffService.add(details));
  }

  protected saveSections(id: string, sections: string[]): void {
    this.staffService.setSections(id, sections);
    this.editingId.set(null);
  }

  protected setActive(id: string, isActive: boolean): void {
    this.staffService.setActive(id, isActive);
  }
}
