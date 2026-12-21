import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PolicyDocument } from './policy-document';

describe('PolicyDocument', () => {
  it('links every section from the contents list', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(PolicyDocument);
    fixture.componentRef.setInput('content', {
      title: 'Test policy',
      updatedOn: '2026-12-21',
      intro: 'Intro',
      sections: [
        { id: 'one', heading: 'One', paragraphs: ['First'] },
        { id: 'two', heading: 'Two', paragraphs: ['Second'], points: ['A', 'B'] },
      ],
    });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('h1')?.textContent).toBe('Test policy');
    expect(element.querySelector('time')?.textContent).toBe('21 December 2026');
    const links = [...element.querySelectorAll('.layout nav a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(['/#one', '/#two']);
    expect(element.querySelectorAll('#two li').length).toBe(2);
  });
});
