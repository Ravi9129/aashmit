import { fakeApi } from '@shared/testing/fake-api';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { fill, render } from '@shared/testing/render';
import { RecentSearchService } from '../../services/recent-search.service';
import { SearchForm } from './search-form';

describe('SearchForm', () => {
  const setup = async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    const { fixture, element } = await render(SearchForm, { inputId: 'site-search' });
    const field = element.querySelector('input')!;
    const press = async (key: string) => {
      field.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await fixture.whenStable();
    };
    const submit = async () => {
      element.querySelector<HTMLButtonElement>('[type="submit"]')!.click();
      await fixture.whenStable();
    };
    return { fixture, element, field, press, submit, router: TestBed.inject(Router) };
  };

  it('opens the search page only when something is typed', async () => {
    const { field, submit, router } = await setup();
    field.value = '   ';
    await submit();
    expect(router.url).toBe('/');
    field.value = ' blue ring ';
    await submit();
    expect(router.url).toBe('/products?q=blue%20ring');
    expect(TestBed.inject(RecentSearchService).searches()).toEqual(['blue ring']);
  });

  it('opens a suggestion with the keyboard, and closes with Escape', async () => {
    const { element, press, submit, router } = await setup();
    fakeApi().on('GET /store/search', {
      categories: [{ slug: 'hoodies', label: 'Hoodies' }],
      brands: [],
      products: [],
    });
    fill(element, 'input', 'hoodies');
    await vi.waitFor(() =>
      expect(element.querySelector('[role="option"]')?.textContent).toContain('Hoodies'),
    );
    await press('Escape');
    expect(element.querySelector('[role="option"]')).toBeNull();
    fill(element, 'input', 'hoodies');
    await vi.waitFor(() =>
      expect(element.querySelector('[role="option"]')?.textContent).toContain('Hoodies'),
    );
    await press('ArrowDown');
    expect(element.querySelector('[aria-selected="true"]')?.textContent).toContain('Hoodies');
    await submit();
    expect(router.url).toBe('/category/clothing/hoodies');
  });
});
