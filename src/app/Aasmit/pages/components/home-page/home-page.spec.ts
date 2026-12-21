import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home-page';

describe('HomePage', () => {
  it('shows every section with one main heading', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelectorAll('h1').length).toBe(1);
    const ids = [...element.querySelectorAll('[aria-labelledby]')].map((section) =>
      section.getAttribute('aria-labelledby')!,
    );
    expect(ids.length).toBe(8);
    expect(ids.filter((id) => !element.querySelector(`#${id}`))).toEqual([]);
  });
});
