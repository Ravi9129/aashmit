import { TestBed } from '@angular/core/testing';
import { AnnouncementBar } from './announcement-bar';

describe('AnnouncementBar', () => {
  it('shows the message', async () => {
    const fixture = TestBed.createComponent(AnnouncementBar);
    fixture.componentRef.setInput('message', 'Free shipping today');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent.trim()).toBe('Free shipping today');
  });
});
