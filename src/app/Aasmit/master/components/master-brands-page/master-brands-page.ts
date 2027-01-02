import { Component, computed, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { BrandRequestRow } from '@modules/brands/components/brand-request-row/brand-request-row';
import { Brand } from '@modules/brands/models/brand.model';
import { BrandService } from '@modules/brands/services/brand.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';

@Component({
  selector: 'app-master-brands-page',
  imports: [BrandRequestRow, ConsolePage, EmptyState, ReasonDialog, ToggleField],
  templateUrl: './master-brands-page.html',
  styleUrl: './master-brands-page.css',
})
export class MasterBrandsPage {
  private readonly brand = inject(BrandService);
  protected readonly requests = this.brand.requests();
  protected readonly brands = this.brand.list();
  protected readonly action = new ApiAction();
  protected readonly otherBrands = computed(() =>
    this.brands.value().filter(({ isOwnBrand }) => !isOwnBrand),
  );
  protected readonly rejectingId = signal<number | null>(null);

  protected approve(brandRequestId: number): Promise<void> {
    return this.save(() => this.brand.approve(brandRequestId));
  }

  protected async reject(reason: string): Promise<void> {
    await this.save(() => this.brand.reject(this.rejectingId()!, reason));
    this.rejectingId.set(null);
  }

  protected setActive(brand: Brand, isActive: boolean): Promise<void> {
    return this.save(() => this.brand.setActive(brand, isActive));
  }

  private async save(work: () => Promise<void>): Promise<void> {
    await this.action.run(work);
    this.requests.reload();
    this.brands.reload();
  }
}
