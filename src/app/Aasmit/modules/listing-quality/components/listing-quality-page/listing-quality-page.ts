import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SessionService } from '@users/core/services/session.service';
import { checkListing } from '../../utils/listing-check';

/** How complete each product of the seller is, with what to add. */
@Component({
  selector: 'app-listing-quality-page',
  imports: [ConsolePage, EmptyState, RouterLink],
  templateUrl: './listing-quality-page.html',
  styleUrl: './listing-quality-page.css',
})
export class ListingQualityPage {
  private readonly listed = inject(ListedProductService);
  private readonly sellerId = inject(SessionService).sellerId;

  /** The weakest first. */
  protected readonly items = computed(() =>
    this.listed
      .productsBySeller(this.sellerId())
      .map((product) => ({ product, ...checkListing(product) }))
      .sort((a, b) => a.score - b.score),
  );
  protected readonly average = computed(() => {
    const scores = this.items().map(({ score }) => score);
    return scores.length
      ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
      : 0;
  });
}
