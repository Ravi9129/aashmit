import { TestBed } from '@angular/core/testing';
import { CATEGORIES } from '@modules/products/catalog/testing/sample-catalog';
import { ProductArtwork } from './product-artwork';

describe('ProductArtwork', () => {
  it('draws every category in its own colours', async () => {
    const fixture = TestBed.createComponent(ProductArtwork);
    for (const { artwork } of CATEGORIES) {
      fixture.componentRef.setInput('artwork', artwork);
      await fixture.whenStable();
      const svg: SVGElement = fixture.nativeElement.querySelector('svg');
      expect(svg.querySelectorAll('path').length).toBeGreaterThan(3);
      expect(svg.style.getPropertyValue('--artwork-base')).toBe(artwork.color);
    }
  });
});
