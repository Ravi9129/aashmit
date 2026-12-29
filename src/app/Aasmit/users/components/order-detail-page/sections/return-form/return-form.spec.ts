import { TestBed } from '@angular/core/testing';
import { RETURN_REASONS } from '@modules/orders/models/return-request.model';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { OrderService } from '@modules/orders/services/order.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { ReturnForm } from './return-form';

describe('ReturnForm', () => {
  it('needs at least one piece', async () => {
    localStorage.clear();
    const { fixture, element } = await render(ReturnForm, { order: sampleOrder() });
    clickText(element, 'Send request');
    await fixture.whenStable();
    expect(element.textContent).toContain('Choose at least one piece.');
    expect(TestBed.inject(ReturnRequestService).requests()).toEqual([]);
  });

  it('never chooses a reason for the shopper', async () => {
    localStorage.clear();
    const { fixture, element } = await render(ReturnForm, { order: sampleOrder() });
    fill(element, 'fieldset select', '1');
    clickText(element, 'Send request');
    await fixture.whenStable();
    expect(element.textContent).toContain('Reason is needed.');
    expect(TestBed.inject(ReturnRequestService).requests()).toEqual([]);
  });

  it('asks for the new option of an exchange, and keeps that piece when it is accepted', async () => {
    localStorage.clear();
    const [product] = SAMPLE_PRODUCTS;
    const [bought, other] = product.variants;
    const orders = TestBed.inject(OrderService);
    const line = { ...sampleOrder().lines[0], productId: product.id, variantId: bought.id };
    orders.place(sampleOrder({ lines: [line] }));
    deliver(orders);
    const order = orders.orderById('AAS-TEST')!;
    const { fixture, element } = await render(ReturnForm, { order });
    fill(element, 'fieldset select', '1');
    fill(element, '.field-grid select', RETURN_REASONS[0]);
    fill(element, '.field-grid app-form-field:last-child select', 'exchange');
    await fixture.whenStable();
    clickText(element, 'Send request');
    await fixture.whenStable();
    expect(element.textContent).toContain('Choose what we should send instead.');
    fill(element, 'app-exchange-options select', other.id);
    clickText(element, 'Send request');
    const returns = TestBed.inject(ReturnRequestService);
    const stock = () =>
      TestBed.inject(ListedProductService)
        .productById(product.id)!
        .variants.find(({ id }) => id === other.id)!.stock;
    const before = stock();
    returns.setStatus(returns.requests()[0].id, 'approved');
    expect(stock()).toBe(before - 1);
  });
});
