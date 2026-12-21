import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductArtwork } from '@modules/dashboard/components/product-artwork/product-artwork';
import { CatalogService } from '@modules/dashboard/services/catalog.service';
import { ShopPanel } from '@pages/models/home-content.model';

/** Cards with four products each, side by side. */
@Component({
  selector: 'app-shop-panels',
  imports: [DecimalPipe, ProductArtwork, RouterLink],
  templateUrl: './shop-panels.html',
  styleUrl: './shop-panels.css',
})
export class ShopPanels {
  private readonly catalog = inject(CatalogService);

  readonly panels = input.required<readonly ShopPanel[]>();
  protected readonly filledPanels = computed(() =>
    this.panels().map((panel) => ({
      ...panel,
      products: this.catalog.productsByIds(panel.productIds),
    })),
  );
}
