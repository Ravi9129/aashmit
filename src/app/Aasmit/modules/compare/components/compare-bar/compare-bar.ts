import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { ProductCompareService } from '../../services/product-compare.service';

/** The home page, product lists and product pages. */
const SHOPPING_PAGES = /^\/(products|clothing|jewellery|brands|$|[?#])/;

/** Stays at the bottom of the store while products are chosen for comparing. */
@Component({
  selector: 'app-compare-bar',
  imports: [Icon, RouterLink],
  templateUrl: './compare-bar.html',
  styleUrl: './compare-bar.css',
})
export class CompareBar {
  protected readonly compare = inject(ProductCompareService);
  private readonly router = inject(Router);
  private readonly navigation = toSignal(this.router.events);
  protected readonly isVisible = computed(() => {
    this.navigation();
    return this.compare.products().length > 0 && SHOPPING_PAGES.test(this.router.url);
  });
}
