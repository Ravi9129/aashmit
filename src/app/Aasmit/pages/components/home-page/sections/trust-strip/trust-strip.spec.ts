import { TestBed } from '@angular/core/testing';
import { TrustStrip } from './trust-strip';

describe('TrustStrip', () => {
  it('uses the shipping and return values from the site config', async () => {
    const fixture = TestBed.createComponent(TrustStrip);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('On orders above ₹999');
    expect(fixture.nativeElement.textContent).toContain('Within 7 days of delivery');
  });
});
