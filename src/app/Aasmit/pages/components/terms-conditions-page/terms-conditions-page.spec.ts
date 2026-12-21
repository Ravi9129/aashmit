import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TermsConditionsPage } from './terms-conditions-page';

describe('TermsConditionsPage', () => {
  it('shows the terms', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(TermsConditionsPage);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('Terms and conditions');
    expect(fixture.nativeElement.querySelector('#returns-and-refunds')).not.toBeNull();
  });
});
