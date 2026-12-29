import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { StockPlanningPage } from './stock-planning-page';

describe('StockPlanningPage', () => {
  it('links each option to a filled purchase order', async () => {
    localStorage.clear();
    const [product] = SAMPLE_PRODUCTS;
    TestBed.inject(ListedProductService).setStock(product.id, product.variants[0].id, 0);
    const { element } = await render(StockPlanningPage);
    expect(element.querySelector('td a')!.getAttribute('href')).toContain('pieces=5');
  });
});
