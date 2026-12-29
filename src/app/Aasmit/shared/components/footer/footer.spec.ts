import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HELP_GROUPS } from '../../data/navigation.data';
import { Footer } from './footer';

describe('Footer', () => {
  it('links to the policies and the FAQ topics', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Footer);
    fixture.componentRef.setInput('groups', HELP_GROUPS);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const paths = [...element.querySelectorAll('nav a')].map((a) => a.getAttribute('href'));
    expect(paths).toContain('/privacy-policy');
    expect(paths).toContain('/terms-and-conditions');
    expect(paths).toContain('/faq#returns');
    expect(element.textContent).toContain(String(new Date().getFullYear()));
  });
});
