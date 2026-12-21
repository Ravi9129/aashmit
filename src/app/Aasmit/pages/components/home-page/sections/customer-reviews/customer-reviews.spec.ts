import { TestBed } from '@angular/core/testing';
import { SAMPLE_REVIEWS } from '@pages/data/home.data';
import { CustomerReviews } from './customer-reviews';

describe('CustomerReviews', () => {
  it('shows each rating as stars and as text', async () => {
    const fixture = TestBed.createComponent(CustomerReviews);
    fixture.componentRef.setInput('reviews', SAMPLE_REVIEWS);
    await fixture.whenStable();
    const last: HTMLElement = fixture.nativeElement.querySelector('li:last-child');
    expect(last.textContent).toContain('★★★★☆');
    expect(last.textContent).toContain('4 out of 5 stars');
  });

  it('hides the section without reviews', async () => {
    const fixture = TestBed.createComponent(CustomerReviews);
    fixture.componentRef.setInput('reviews', []);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('section')).toBeNull();
  });
});
