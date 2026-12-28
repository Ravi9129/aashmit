import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { NewsletterService } from '../../services/newsletter.service';
import { SubscribersPage } from './subscribers-page';

describe('SubscribersPage', () => {
  it('lists and removes people', async () => {
    localStorage.clear();
    TestBed.inject(NewsletterService).subscribe('a@example.com');
    const { fixture, element } = await render(SubscribersPage);
    expect(element.textContent).toContain('a@example.com');
    clickText(element, 'Remove');
    await fixture.whenStable();
    expect(element.textContent).toContain('Nobody has subscribed yet');
  });
});
