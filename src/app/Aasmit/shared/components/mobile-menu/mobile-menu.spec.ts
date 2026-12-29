import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HELP_GROUPS } from '@shared/data/navigation.data';
import { stubDialog } from '@shared/testing/stub-dialog';
import { MobileMenu } from './mobile-menu';

describe('MobileMenu', () => {
  it('asks to close after a link is chosen', async () => {
    stubDialog();
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    const fixture = TestBed.createComponent(MobileMenu);
    let closed = 0;
    fixture.componentInstance.closed.subscribe(() => closed++);
    fixture.componentRef.setInput('groups', HELP_GROUPS);
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('nav a').click();
    expect(closed).toBe(1);
  });
});
