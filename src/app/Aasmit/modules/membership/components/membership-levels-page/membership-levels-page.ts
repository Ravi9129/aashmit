import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { MembershipLevel } from '../../models/membership-level.model';
import { MembershipLevelService } from '../../services/membership-level.service';

/** The master team sets when a level starts and what it gives. */
@Component({
  selector: 'app-membership-levels-page',
  imports: [ConsolePage],
  templateUrl: './membership-levels-page.html',
  styleUrl: './membership-levels-page.css',
})
export class MembershipLevelsPage {
  private readonly membershipLevel = inject(MembershipLevelService);
  protected readonly levels = this.membershipLevel.list();
  protected readonly action = new ApiAction();

  /** Wrong numbers are not saved, and the field shows the old one again. */
  protected async save(
    level: MembershipLevel,
    key: 'spentFrom' | 'extraPercent',
    field: HTMLInputElement,
  ): Promise<void> {
    const isSaved =
      !!field.value &&
      field.checkValidity() &&
      (await this.action.run(() =>
        this.membershipLevel.change({ ...level, [key]: Number(field.value) }),
      ));
    if (isSaved) this.levels.reload();
    else field.value = `${level[key]}`;
  }
}
