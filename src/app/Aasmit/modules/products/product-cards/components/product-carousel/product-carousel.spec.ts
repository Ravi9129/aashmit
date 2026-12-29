import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductCarousel } from './product-carousel';

describe('ProductCarousel', () => {
  it('labels the section and scrolls with the arrows', async () => {
    const fixture = TestBed.createComponent(ProductCarousel);
    fixture.componentRef.setInput('heading', 'Most bought');
    fixture.componentRef.setInput('headingId', 'most-bought');
    fixture.componentRef.setInput('products', SAMPLE_PRODUCTS.slice(0, 5));
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('section')?.getAttribute('aria-labelledby')).toBe('most-bought');

    const track = element.querySelector('ul')!;
    const offsets: (number | undefined)[] = [];
    Object.defineProperty(track, 'clientWidth', { value: 1000 });
    track.scrollBy = ((options: ScrollToOptions) =>
      offsets.push(options.left)) as typeof track.scrollBy;
    const [previous, next] = element.querySelectorAll<HTMLButtonElement>('.controls button');
    next.click();
    previous.click();
    expect(offsets).toEqual([800, -800]);
  });
});
