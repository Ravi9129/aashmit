import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { SearchForm } from './search-form';

describe('SearchForm', () => {
  it('opens the search page only when something is typed', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    const fixture = TestBed.createComponent(SearchForm);
    fixture.componentRef.setInput('inputId', 'site-search');
    await fixture.whenStable();
    const router = TestBed.inject(Router);
    const field: HTMLInputElement = fixture.nativeElement.querySelector('input');
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    field.value = '   ';
    button.click();
    await fixture.whenStable();
    expect(router.url).toBe('/');

    field.value = ' blue ring ';
    button.click();
    await fixture.whenStable();
    expect(router.url).toBe('/products?q=blue%20ring');
  });
});
