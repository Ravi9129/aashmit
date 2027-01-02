import { DecimalPipe, DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { RunSheet } from '../../models/run-sheet.model';
import { RunSheetService } from '../../services/run-sheet.service';
import { RunSheetTable } from '../run-sheet-table/run-sheet-table';

/** The delivery list of each courier for today, to print or to start. */
@Component({
  selector: 'app-run-sheet-page',
  imports: [ConsolePage, DecimalPipe, EmptyState, RunSheetTable],
  templateUrl: './run-sheet-page.html',
  styleUrl: './run-sheet-page.css',
})
export class RunSheetPage {
  private readonly runSheet = inject(RunSheetService);
  private readonly document = inject(DOCUMENT);

  protected readonly sheets = this.runSheet.list();
  protected readonly action = new ApiAction();
  private readonly courierId = signal(0);
  /** The chosen courier, or the first one. */
  protected readonly sheet = computed(() => {
    const sheets = this.sheets.value();
    return sheets.find(({ courierId }) => courierId === this.courierId()) ?? sheets.at(0);
  });
  protected readonly waiting = computed(
    () => this.sheet()?.stops.filter(({ order }) => order.status === 'shipped').length ?? 0,
  );

  protected choose(courierId: number): void {
    this.courierId.set(courierId);
  }

  protected async start(sheet: RunSheet): Promise<void> {
    await this.action.run(() => this.runSheet.start(sheet));
    this.sheets.reload();
  }

  protected print(): void {
    this.document.defaultView?.print();
  }
}
