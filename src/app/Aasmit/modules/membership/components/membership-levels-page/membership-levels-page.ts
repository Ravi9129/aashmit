import { Component, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { MembershipService } from '../../services/membership.service';

/** The master team sets when a level starts and what it gives. */
@Component({
  selector: 'app-membership-levels-page',
  imports: [ConsolePage],
  templateUrl: './membership-levels-page.html',
  styleUrl: './membership-levels-page.css',
})
export class MembershipLevelsPage {
  protected readonly membership = inject(MembershipService);

  /** Wrong numbers are not saved, and the field shows the old one again. */
  protected save(id: string, key: 'from' | 'extraPercent', field: HTMLInputElement): void {
    const value = Number(field.value);
    const level = this.membership.levels().find((item) => item.id === id);
    if (!level) return;
    if (field.value && field.checkValidity()) this.membership.change(id, { [key]: value });
    else field.value = `${level[key]}`;
  }
}
