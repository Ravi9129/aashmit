import { Component, inject, input, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { FormControl, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FormField } from '@shared/components/form-field/form-field';
import { SessionService } from '@users/core/services/session.service';
import { StoreQuestionService } from '../../services/store-question.service';

/** Answered questions, and a box to ask a new one. */

@Component({
  selector: 'app-product-questions',
  imports: [FormField, RouterLink],
  templateUrl: './product-questions.html',
  styleUrl: './product-questions.css',
})
export class ProductQuestions {
  private readonly storeQuestion = inject(StoreQuestionService);
  protected readonly customerId = inject(SessionService).customerId;

  /** Name of the product in the address. */
  readonly productId = input.required<string>();
  protected readonly questions = this.storeQuestion.answeredFor(this.productId).value;
  protected readonly isSent = signal(false);
  protected readonly problem = signal('');
  protected readonly question = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/)],
  });

  protected async ask(event: Event): Promise<void> {
    event.preventDefault();
    this.question.markAsTouched();
    if (this.question.invalid) return;
    this.problem.set('');
    try {
      await this.storeQuestion.ask(this.productId(), this.question.value.trim());
      this.question.reset();
      this.isSent.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
