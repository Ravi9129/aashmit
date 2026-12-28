import { TestBed } from '@angular/core/testing';
import { PageSeoService } from './page-seo.service';

describe('PageSeoService', () => {
  it('describes a page, keeps seller text safe and resets', () => {
    const seo = TestBed.inject(PageSeoService);
    const data = () => document.getElementById('structured-data');
    seo.describe('A warm hoodie', { name: '</script><b>' });
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'A warm hoodie',
    );
    expect(data()?.textContent).not.toContain('<');
    expect(JSON.parse(data()!.textContent!)).toEqual({ name: '</script><b>' });
    seo.reset();
    expect(data()).toBeNull();
  });
});
