import { Component, computed, inject, input } from '@angular/core';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { createId } from '@shared/utils/create-id';
import { PurchaseOrderTable } from '@vendor/components/purchase-order-table/purchase-order-table';
import { VendorForm } from '@vendor/components/vendor-form/vendor-form';
import { PurchaseOrderDetails, PurchaseOrderStatus } from '@vendor/models/purchase-order.model';
import { Vendor } from '@vendor/models/vendor.model';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { TestUserService } from '@users/core/services/test-user.service';
import { VendorService } from '@vendor/services/vendor.service';
import { PurchaseOrderForm } from '../purchase-order-form/purchase-order-form';

/** Suppliers of the Aasmit store and the stock ordered from them. */

@Component({
  selector: 'app-vendors-page',
  imports: [ConsolePage, PurchaseOrderForm, PurchaseOrderTable, VendorForm],
  templateUrl: './vendors-page.html',
  styleUrl: './vendors-page.css',
})
export class VendorsPage {
  private readonly vendorService = inject(VendorService);
  private readonly purchaseOrder = inject(PurchaseOrderService);
  private readonly listed = inject(ListedProductService);

  private readonly testUser = inject(TestUserService);

  /** From the address, when it was opened by the stock planning page. */
  readonly product = input<string>();
  readonly option = input<string>();
  readonly pieces = input<string>();
  protected readonly draft = computed(() => {
    const [productId, variantId] = [this.product(), this.option()];
    return productId && variantId
      ? { productId, variantId, quantity: Number(this.pieces()) || 1 }
      : undefined;
  });

  protected readonly vendors = this.vendorService.vendors;
  protected readonly orders = this.purchaseOrder.purchaseOrders;
  protected readonly products = computed(() => this.listed.productsBySeller(OWN_SELLER_ID));
  protected readonly allowedSteps: PurchaseOrderStatus[] = ['received'];

  protected addVendor(details: Omit<Vendor, 'id'>): void {
    const id = createId('VEN');
    this.vendorService.save({ ...details, id });
    if (details.email) {
      this.testUser.add({ role: 'vendor', name: details.name, accountId: id }, details.email);
    }
  }

  protected createOrder(details: PurchaseOrderDetails): void {
    this.purchaseOrder.create(details);
  }
}
