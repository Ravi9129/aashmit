import { Component, inject, signal } from '@angular/core';
import { NewsletterService } from '../../services/newsletter.service';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** News by email, in the footer. */
@Component({
  selector: 'app-newsletter-form',

  templateUrl: './newsletter-form.html',
  styleUrl: './newsletter-form.css',
})
export class NewsletterForm {
  private readonly newsletter = inject(NewsletterService);
  protected readonly subscribedEmail = signal('');
  protected readonly isWrong = signal(false);

  protected subscribe(event: Event, field: HTMLInputElement): void {
    event.preventDefault();
    const email = field.value.trim();
    this.isWrong.set(!EMAIL.test(email));
    if (this.isWrong()) return;
    this.newsletter.subscribe(email);
    this.subscribedEmail.set(email);
  }

  protected undo(): void {
    this.newsletter.unsubscribe(this.subscribedEmail());
    this.subscribedEmail.set('');
  }
}
