import { Component, computed, inject, signal } from '@angular/core';
import { BrandRequestRow } from '@modules/brands/components/brand-request-row/brand-request-row';
import { BrandService } from '@modules/brands/services/brand.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { OWN_BRAND_ID, OWN_SELLER_ID } from '@shared/data/own-store.data';

/** Brand requests from sellers, and a switch for each brand. */

@Component({
  selector: 'app-master-brands-page',
  imports: [BrandRequestRow, ConsolePage, EmptyState, ReasonDialog, ToggleField],
  templateUrl: './master-brands-page.html',
  styleUrl: './master-brands-page.css',
})
export class MasterBrandsPage {
  private readonly brand = inject(BrandService);
  private readonly seller = inject(SellerAccountService);

  protected readonly requests = computed(() =>
    this.brand
      .requests()
      .filter(({ sellerId }) => sellerId !== OWN_SELLER_ID)
      .map((request) => ({
        request,
        sellerName: this.seller.sellerById(request.sellerId)?.storeName ?? request.sellerId,
      })),
  );
  protected readonly otherBrands = computed(() =>
    this.brand.brands().filter(({ id }) => id !== OWN_BRAND_ID),
  );
  protected readonly rejectingId = signal<string | null>(null);

  protected approve(id: string): void {
    this.brand.approve(id);
  }

  protected reject(reason: string): void {
    this.brand.reject(this.rejectingId()!, reason);
    this.rejectingId.set(null);
  }

  protected setActive(id: string, isActive: boolean): void {
    this.brand.setActive(id, isActive);
  }
}
