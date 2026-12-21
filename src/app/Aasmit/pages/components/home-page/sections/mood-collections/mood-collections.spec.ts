import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MOODS } from '@pages/data/home.data';
import { MoodCollections } from './mood-collections';

describe('MoodCollections', () => {
  it('shows a linked card for each mood', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(MoodCollections);
    fixture.componentRef.setInput('moods', MOODS);
    await fixture.whenStable();
    const links: HTMLAnchorElement[] = [...fixture.nativeElement.querySelectorAll('li a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual(MOODS.map((m) => m.path));
  });
});
