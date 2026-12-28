import { TestBed } from '@angular/core/testing';
import { AnnouncementBar } from './announcement-bar';

describe('AnnouncementBar', () => {
  it('shows the message and quick links', async () => {
    const fixture = TestBed.createComponent(AnnouncementBar);
    fixture.componentRef.setInput('message', 'Free shipping today');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('p')?.textContent).toBe('Free shipping today');
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/track-order');
  });
});
