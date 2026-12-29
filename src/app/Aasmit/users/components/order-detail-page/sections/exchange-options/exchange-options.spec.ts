import { TestBed } from '@angular/core/testing';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { fill, render } from '@shared/testing/render';
import { ExchangeOptions } from './exchange-options';

describe('ExchangeOptions', () => {
  it('offers only other options with enough stock', async () => {
    localStorage.clear();
    const product = SAMPLE_PRODUCTS[0];
    const [bought, other] = product.variants;
    TestBed.inject(ListedProductService).setStock(product.id, other.id, 1);
    const line = { ...sampleOrder().lines[0], productId: product.id, variantId: bought.id };
    const { fixture, element } = await render(ExchangeOptions, { line, quantity: 1 });
    const sent: unknown[] = [];
    fixture.componentInstance.chosen.subscribe((choice) => sent.push(choice));
    const ids = () => [...element.querySelectorAll('option')].map(({ value }) => value);
    expect(ids()).toContain(other.id);
    expect(ids()).not.toContain(bought.id);
    fill(element, 'select', other.id);
    expect(sent).toEqual([{ variantId: other.id, option: `${other.color}, ${other.size}` }]);
    fixture.componentRef.setInput('quantity', 2);
    await fixture.whenStable();
    expect(ids()).not.toContain(other.id);
  });
});
