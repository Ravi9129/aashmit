import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ListingQualityService } from '../../services/listing-quality.service';

/** How complete each product of the seller is, with what to add. */
@Component({
  selector: 'app-listing-quality-page',
  imports: [ConsolePage, EmptyState, RouterLink],
  templateUrl: './listing-quality-page.html',
  styleUrl: './listing-quality-page.css',
})
export class ListingQualityPage {
  protected readonly quality = inject(ListingQualityService).quality();
}
