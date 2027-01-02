import { Component, computed, inject, input } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { PurchaseOrderTable } from '@vendor/components/purchase-order-table/purchase-order-table';
import { VendorForm } from '@vendor/components/vendor-form/vendor-form';
import { PurchaseOrderDetails } from '@vendor/models/purchase-order.model';
import { Vendor, VendorDetails } from '@vendor/models/vendor.model';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { VendorService } from '@vendor/services/vendor.service';
import { PurchaseOrderForm } from '../purchase-order-form/purchase-order-form';

@Component({
  selector: 'app-vendors-page',
  imports: [ConsolePage, PurchaseOrderForm, PurchaseOrderTable, ToggleField, VendorForm],
  templateUrl: './vendors-page.html',
  styleUrl: './vendors-page.css',
})
export class VendorsPage {
  private readonly vendorService = inject(VendorService);
  private readonly purchaseOrder = inject(PurchaseOrderService);

  /** From the address, when it was opened by the stock planning page. */
  readonly product = input<string>();
  readonly option = input<string>();
  readonly pieces = input<string>();
  protected readonly vendors = this.vendorService.vendors();
  protected readonly orders = this.purchaseOrder.orders('/master');
  protected readonly products = this.purchaseOrder.products();
  protected readonly action = new ApiAction();
  /** Waits for the products, because their options fill the last list of the form. */
  protected readonly draft = computed(() => {
    const [productId, variantId] = [this.product(), this.option()];
    return productId && variantId && this.products.isLoaded()
      ? { productId, variantId, quantity: Number(this.pieces()) || 1 }
      : undefined;
  });

  protected async addVendor(details: VendorDetails): Promise<void> {
    await this.action.run(() => this.vendorService.add(details));
    this.vendors.reload();
  }

  protected async setActive(vendor: Vendor, isActive: boolean): Promise<void> {
    await this.action.run(() => this.vendorService.setActive(vendor, isActive));
    this.vendors.reload();
  }

  protected async createOrder(details: PurchaseOrderDetails): Promise<void> {
    await this.action.run(() => this.purchaseOrder.create(details));
    this.orders.reload();
  }
}
