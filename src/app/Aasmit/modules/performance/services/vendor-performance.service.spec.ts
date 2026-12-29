import { TestBed } from '@angular/core/testing';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { VendorService } from '@vendor/services/vendor.service';
import { VendorPerformanceService } from './vendor-performance.service';

describe('VendorPerformanceService', () => {
  it('counts late and damaged stock', () => {
    localStorage.clear();
    const purchase = TestBed.inject(PurchaseOrderService);
    const vendorId = 'v';
    TestBed.inject(VendorService).save({
      id: vendorId,
      name: 'V',
      contactName: '',
      phone: '',
      email: '',
      address: '',
    });
    purchase.create({
      vendorId,
      productId: 'heavyweight-tee',
      variantId: 'maroon-m',
      quantity: 10,
      unitCost: 5,
      neededBy: '2020-01-01',
    });
    const [{ id }] = purchase.purchaseOrdersByVendor(vendorId);
    purchase.setStatus(id, 'accepted');
    purchase.setStatus(id, 'dispatched');
    purchase.receive(id, { goodPieces: 8, damagedPieces: 2, note: '' });
    const found = TestBed.inject(VendorPerformanceService)
      .vendors()
      .find((vendor) => vendor.id === vendorId);
    expect(found).toMatchObject({ orders: 1, onTime: 0, received: 8, damaged: 2 });
  });
});
