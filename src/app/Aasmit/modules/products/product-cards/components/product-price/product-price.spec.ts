import { TestBed } from '@angular/core/testing';
import { ProductPrice } from './product-price';

describe('ProductPrice', () => {
  const render = async (price: number, compareAtPrice?: number) => {
    const fixture = TestBed.createComponent(ProductPrice);
    fixture.componentRef.setInput('price', price);
    fixture.componentRef.setInput('compareAtPrice', compareAtPrice);
    await fixture.whenStable();
    return (fixture.nativeElement.textContent as string).trim();
  };

  it('shows the saving, never rounded up', async () => {
    const text = await render(1499, 1999);
    expect(text).toContain('₹1,499');
    expect(text).toContain('25% off');
    expect(await render(1001, 2000)).toContain('49% off');
  });

  it('shows only the price when there is no real discount', async () => {
    expect(await render(999)).toBe('₹999');
    expect(await render(999, 999)).toBe('₹999');
  });
});
