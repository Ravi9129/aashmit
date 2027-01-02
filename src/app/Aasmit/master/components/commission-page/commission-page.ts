import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { CommissionService } from '../../services/commission.service';

/** What the store keeps from each sale, by category. */

@Component({
  selector: 'app-commission-page',
  imports: [ConsolePage],
  templateUrl: './commission-page.html',
  styleUrl: './commission-page.css',
})
export class CommissionPage {
  private readonly commission = inject(CommissionService);

  protected readonly defaultPercent = this.commission.standard.value;
  protected readonly defaultProblem = this.commission.standard.problem;
  protected readonly categories = this.commission.categories;
  protected readonly isSaved = signal(false);
  protected readonly problem = signal('');

  protected async setDefault(value: string): Promise<void> {
    const percent = this.percent(value);
    if (percent !== null) await this.run(() => this.commission.setStandard(percent));
  }

  /** An empty field goes back to the default. */
  protected async setCategory(categoryId: number, value: string): Promise<void> {
    await this.run(() => this.commission.setCategory(categoryId, this.percent(value)));
  }

  private async run(work: () => Promise<void>): Promise<void> {
    this.isSaved.set(false);
    this.problem.set('');
    try {
      await work();
      this.isSaved.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }

  private percent(value: string): number | null {
    return value === '' ? null : Math.min(Math.max(Number(value), 0), 100);
  }
}
