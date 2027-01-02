import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { fill, render } from '@shared/testing/render';
import { GiftFinderPage } from './gift-finder-page';

describe('GiftFinderPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows only presents that fit the answers', async () => {
    const { element } = await render(GiftFinderPage, { budget: '1000', size: 'unknown' });
    expect(element.textContent).toContain('Blue Stone Ring');
    expect(element.textContent).not.toContain('Heavyweight T-shirt');
  });

  it('keeps an answer in the address', async () => {
    const { fixture, element } = await render(GiftFinderPage, { budget: '1', kind: 'jewellery' });
    expect(element.textContent).toContain('No present fits these answers');
    fill(element, 'select', '500');
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/?budget=500');
  });
});
