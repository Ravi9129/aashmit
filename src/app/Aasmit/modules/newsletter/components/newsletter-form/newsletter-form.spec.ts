import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { NewsletterService } from '../../services/newsletter.service';
import { NewsletterForm } from './newsletter-form';

describe('NewsletterForm', () => {
  it('checks the address, adds it and can remove it again', async () => {
    localStorage.clear();
    const { fixture, element } = await render(NewsletterForm);
    const service = TestBed.inject(NewsletterService);
    fill(element, 'input', 'wrong');
    clickText(element, 'Subscribe');
    await fixture.whenStable();
    expect(element.querySelector('[role="alert"]')).not.toBeNull();
    fill(element, 'input', 'Name@Example.com');
    clickText(element, 'Subscribe');
    await fixture.whenStable();
    expect(service.subscribers().map(({ id }) => id)).toEqual(['name@example.com']);
    clickText(element, 'Remove it');
    expect(service.subscribers()).toEqual([]);
  });
});
