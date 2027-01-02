import { fakeApi } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { GiftFinderPage } from './gift-finder-page';

describe('GiftFinderPage', () => {
  it('asks the API for presents that fit the answers', async () => {
    const { element } = await render(GiftFinderPage, { budget: '1000', size: 'unknown' });
    expect(element.textContent).toContain('Blue Stone Ring');
    const { query } = fakeApi().requests.find(({ call }) => call === 'GET /store/products')!;
    expect(query).toContain('prices=0-1000');
    expect(query).toContain('withoutSizesOnly=true');
  });

  it('keeps an answer in the address', async () => {
    fakeApi().on('GET /store/products', { items: [], total: 0 });
    const { fixture, element } = await render(GiftFinderPage, { budget: '1', kind: 'jewellery' });
    expect(element.textContent).toContain('No present fits these answers');
    fill(element, 'input', '500');
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/?budget=500');
  });
});
