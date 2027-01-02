import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { ListingQualityPage } from './listing-quality-page';

describe('ListingQualityPage', () => {
  it('lists the products of the seller, the weakest first', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'seller', name: 'A', accountId: 'aasmit' });
    const { element } = await render(ListingQualityPage);
    const scores = [...element.querySelectorAll('meter')].map(({ value }) => value);
    expect(scores.length).toBeGreaterThan(5);
    expect(scores).toEqual([...scores].sort((a, b) => a - b));
    expect(element.textContent).toContain('Add a real photo.');
  });
});
