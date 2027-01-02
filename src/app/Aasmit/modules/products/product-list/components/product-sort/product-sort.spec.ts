import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { render } from '@shared/testing/render';
import { ProductSortMenu } from './product-sort';

describe('ProductSortMenu', () => {
  it('shows the count and keeps the chosen order in the address', async () => {
    const { fixture, element } = await render(ProductSortMenu, { count: 1, sort: 'featured' });
    expect(element.textContent).toContain('1 product');
    const select = element.querySelector('select')!;
    select.value = 'price-low';
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/?sort=price-low');
  });
});
