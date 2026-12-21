import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CATEGORIES } from '@modules/dashboard/testing/sample-catalog';
import { CategoryStrip } from './category-strip';

describe('CategoryStrip', () => {
  it('links each category to its department listing', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(CategoryStrip);
    fixture.componentRef.setInput('categories', CATEGORIES);
    await fixture.whenStable();
    const links: HTMLAnchorElement[] = [...fixture.nativeElement.querySelectorAll('a')];
    expect(links.length).toBe(CATEGORIES.length);
    expect(links[0].getAttribute('href')).toBe('/clothing/hoodies');
    expect(links.at(-1)?.getAttribute('href')).toBe('/jewellery/bangles');
  });
});
