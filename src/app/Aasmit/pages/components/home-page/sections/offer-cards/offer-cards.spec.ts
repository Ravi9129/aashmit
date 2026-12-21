import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OFFERS } from '@pages/data/home.data';
import { OfferCards } from './offer-cards';

describe('OfferCards', () => {
  it('links each offer to its products', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(OfferCards);
    fixture.componentRef.setInput('offers', OFFERS);
    await fixture.whenStable();
    const links: HTMLAnchorElement[] = [...fixture.nativeElement.querySelectorAll('li a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual(OFFERS.map((o) => o.path));
  });
});
