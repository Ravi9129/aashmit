import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { LISTING_STATUS_LABELS } from '../../data/listing-status.data';
import { TeamProduct } from '../../models/team-product.model';

@Component({
  selector: 'app-listed-product-row',
  imports: [DecimalPipe, ProductPicture, StatusBadge],
  templateUrl: './listed-product-row.html',
  styleUrl: './listed-product-row.css',
})
export class ListedProductRow {
  readonly product = input.required<TeamProduct>();

  protected readonly status = computed(() => LISTING_STATUS_LABELS[this.product().status]);
  protected readonly variants = computed(() =>
    this.product().colors.flatMap(({ variants }) => variants),
  );
  protected readonly stock = computed(() =>
    this.variants().reduce((sum, { stock }) => sum + stock, 0),
  );
}
