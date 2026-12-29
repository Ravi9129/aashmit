import { DecimalPipe, DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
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
  protected readonly runSheet = inject(RunSheetService);
  private readonly document = inject(DOCUMENT);

  private readonly courierName = signal('');
  /** The chosen courier, or the first one. */
  protected readonly sheet = computed(() => {
    const sheets = this.runSheet.sheets();
    return sheets.find(({ courierName }) => courierName === this.courierName()) ?? sheets[0];
  });
  protected readonly waiting = computed(
    () => this.sheet()?.stops.filter(({ order }) => order.status === 'shipped').length ?? 0,
  );

  protected choose(courierName: string): void {
    this.courierName.set(courierName);
  }

  protected print(): void {
    this.document.defaultView?.print();
  }
}
