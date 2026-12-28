import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { StoreCheckService } from '../../services/store-check.service';

/** Things that may need a look. Nothing is changed by itself. */
@Component({
  selector: 'app-store-checks-page',
  imports: [ConsolePage, EmptyState, RouterLink],
  templateUrl: './store-checks-page.html',
  styleUrl: './store-checks-page.css',
})
export class StoreChecksPage {
  private readonly storeCheck = inject(StoreCheckService);
  protected readonly checks = computed(() => this.storeCheck.checks());
}
