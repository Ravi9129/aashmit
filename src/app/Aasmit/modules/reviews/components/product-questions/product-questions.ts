import { Component, computed, inject, input, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FormField } from '@shared/components/form-field/form-field';
import { SessionService } from '@users/core/services/session.service';
import { ProductQuestionService } from '../../services/product-question.service';

/** Answered questions, and a box to ask a new one. */

@Component({
  selector: 'app-product-questions',
  imports: [FormField, RouterLink],
  templateUrl: './product-questions.html',
  styleUrl: './product-questions.css',
})
export class ProductQuestions {
  private readonly questionService = inject(ProductQuestionService);
  protected readonly customerId = inject(SessionService).customerId;

  readonly productId = input.required<string>();
  protected readonly questions = computed(() => this.questionService.answeredFor(this.productId()));
  protected readonly isSent = signal(false);
  protected readonly question = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/)],
  });

  protected ask(event: Event): void {
    event.preventDefault();
    this.question.markAsTouched();
    if (this.question.invalid) return;
    this.questionService.ask(this.customerId(), this.productId(), this.question.value.trim());
    this.question.reset();
    this.isSent.set(true);
  }
}
