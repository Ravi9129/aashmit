import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { SELLER_STATUS_LABELS } from '@seller/data/seller-status.data';
import { SellerAccount } from '@seller/models/seller-account.model';
import { SellerStatus } from '@seller/models/seller-company.model';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { DepartmentChoiceService } from '@modules/products/categories/services/department-choice.service';

@Component({
  selector: 'app-sellers-page',
  imports: [ConsolePage, DatePipe, EmptyState, Pager, ReasonDialog, StatusBadge],
  templateUrl: './sellers-page.html',
  styleUrl: './sellers-page.css',
})
export class SellersPage {
  private readonly sellerAccount = inject(SellerAccountService);

  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly sellers = this.sellerAccount.sellers(() => ({
    page: this.page(),
    pageSize: this.pageSize,
  }));
  protected readonly others = computed(() =>
    this.sellers.value().items.filter(({ isOwnStore }) => !isOwnStore),
  );
  private readonly departments = inject(DepartmentChoiceService).list();
  protected readonly action = new ApiAction();
  protected readonly labels = SELLER_STATUS_LABELS;
  /** Seller and new status that wait for a reason. */
  protected readonly pending = signal<{ id: number; status: SellerStatus } | null>(null);

  protected departmentsOf({ departmentIds }: SellerAccount): string {
    return this.departments
      .value()
      .filter(({ departmentId }) => departmentIds.includes(departmentId))
      .map(({ label }) => label)
      .join(' and ');
  }

  protected approve(id: number): Promise<void> {
    return this.save(() => this.sellerAccount.setStatus(id, 'approved'));
  }

  protected setCashOnDelivery(id: number, isAllowed: boolean): Promise<void> {
    return this.save(() => this.sellerAccount.setCashOnDelivery(id, isAllowed));
  }

  protected async confirm(reason: string): Promise<void> {
    const pending = this.pending();
    if (pending) {
      await this.save(() => this.sellerAccount.setStatus(pending.id, pending.status, reason));
    }
    this.pending.set(null);
  }

  private async save(work: () => Promise<void>): Promise<void> {
    await this.action.run(work);
    this.sellers.reload();
  }
}
