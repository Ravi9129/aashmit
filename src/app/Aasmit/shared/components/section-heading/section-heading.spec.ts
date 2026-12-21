import { TestBed } from '@angular/core/testing';
import { SectionHeading } from './section-heading';

describe('SectionHeading', () => {
  it('renders the heading with its id and an optional description', async () => {
    const fixture = TestBed.createComponent(SectionHeading);
    fixture.componentRef.setInput('heading', 'Most bought');
    fixture.componentRef.setInput('headingId', 'most-bought');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('#most-bought')?.textContent).toBe('Most bought');
    expect(element.querySelector('p')).toBeNull();

    fixture.componentRef.setInput('description', 'Picked by shoppers');
    await fixture.whenStable();
    expect(element.querySelector('p')?.textContent).toBe('Picked by shoppers');
  });
});
