import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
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

  protected readonly problem = signal('');

  protected async subscribe(event: Event, field: HTMLInputElement): Promise<void> {
    event.preventDefault();
    const email = field.value.trim();
    this.problem.set('');
    this.isWrong.set(!EMAIL.test(email));
    if (this.isWrong()) return;
    try {
      await this.newsletter.subscribe(email);
      this.subscribedEmail.set(email);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
