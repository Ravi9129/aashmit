import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FaqPage } from './faq-page';

describe('FaqPage', () => {
  it('has the topics that the footer links to, and filters by text', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(FaqPage);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('#shipping')).not.toBeNull();
    expect(element.querySelector('#returns')).not.toBeNull();

    const field = element.querySelector('input')!;
    const search = async (text: string) => {
      field.value = text;
      field.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };
    await search('real GOLD');
    expect(element.querySelectorAll('details').length).toBe(1);
    await search('zzz');
    expect(element.textContent).toContain('No answers match “zzz”');
  });
});
