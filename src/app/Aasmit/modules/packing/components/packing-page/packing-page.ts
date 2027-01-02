import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { PackingList } from '../packing-list/packing-list';
import { PickList } from '../pick-list/pick-list';
import { PackingService } from '../../services/packing.service';

/** Confirms and packs many orders of the seller at once. */
@Component({
  selector: 'app-packing-page',
  imports: [ConsolePage, PackingList, PickList],
  templateUrl: './packing-page.html',
  styleUrl: './packing-page.css',
})
export class PackingPage {
  private readonly packing = inject(PackingService);

  protected readonly newOrders = this.packing.orders('placed');
  protected readonly toPack = this.packing.orders('confirmed');
  protected readonly pickItems = this.packing.pickItems();
  protected readonly action = new ApiAction();

  protected async move(orderNumbers: readonly string[], status: 'confirmed' | 'packed') {
    await this.action.run(() => this.packing.move(orderNumbers, status));
    this.newOrders.reload();
    this.toPack.reload();
    this.pickItems.reload();
  }
}
