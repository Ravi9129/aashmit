import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { StockPlanningService } from './stock-planning.service';

describe('StockPlanningService', () => {
  it('suggests pieces from the sales, less what is on the way', () => {
    localStorage.clear();
    const [product] = SAMPLE_PRODUCTS;
    const [variant] = product.variants;
    const planning = TestBed.inject(StockPlanningService);
    const need = () => planning.needs().find((item) => item.variant.id === variant.id);
    const line = { ...sampleOrder().lines[0], productId: product.id, variantId: variant.id };
    const events = [{ status: 'placed' as const, on: new Date().toISOString() }];
    TestBed.inject(OrderService).place(sampleOrder({ lines: [{ ...line, quantity: 20 }], events }));
    TestBed.inject(ListedProductService).setStock(product.id, variant.id, 10);
    expect(need()).toMatchObject({ sold: 20, daysLeft: 15, suggested: 20 });
    TestBed.inject(PurchaseOrderService).create({
      vendorId: 'v',
      productId: product.id,
      variantId: variant.id,
      quantity: 15,
      unitCost: 100,
      neededBy: '2026-12-31',
    });
    expect(need()).toMatchObject({ onTheWay: 15, suggested: 5 });
  });
});
