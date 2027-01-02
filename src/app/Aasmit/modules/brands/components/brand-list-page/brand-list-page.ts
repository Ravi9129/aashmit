import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StoreBrandService } from '../../services/store-brand.service';

/** All brands that shoppers can buy now. */
@Component({
  selector: 'app-brand-list-page',
  imports: [PageHeader, RouterLink],
  templateUrl: './brand-list-page.html',
  styleUrl: './brand-list-page.css',
})
export class BrandListPage {
  private readonly storeBrands = inject(StoreBrandService).brands;

  protected readonly problem = this.storeBrands.problem;
  protected readonly brands = computed(() =>
    [...this.storeBrands.value()].sort((a, b) => b.productCount - a.productCount),
  );
}
