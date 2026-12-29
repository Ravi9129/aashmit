import { Component, computed, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SessionService } from '@users/core/services/session.service';
import { PackingService } from '../../services/packing.service';
import { PackingList } from '../packing-list/packing-list';
import { PickList } from '../pick-list/pick-list';

/** Confirms and packs many orders of the seller at once. */
@Component({
  selector: 'app-packing-page',
  imports: [ConsolePage, PackingList, PickList],
  templateUrl: './packing-page.html',
  styleUrl: './packing-page.css',
})
export class PackingPage {
  protected readonly packing = inject(PackingService);
  private readonly sellerId = inject(SessionService).sellerId;

  protected readonly newOrders = computed(() => this.packing.orders(this.sellerId(), 'placed'));
  protected readonly toPack = computed(() => this.packing.orders(this.sellerId(), 'confirmed'));
  protected readonly pickItems = computed(() => this.packing.pickItems(this.toPack()));
}
