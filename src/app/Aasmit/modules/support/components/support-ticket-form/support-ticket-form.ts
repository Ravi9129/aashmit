import { Component, inject, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { SupportTicketDetails } from '../../models/support-ticket.model';

@Component({
  selector: 'app-support-ticket-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './support-ticket-form.html',
  styleUrl: './support-ticket-form.css',
})
export class SupportTicketForm {
  readonly sent = output<SupportTicketDetails>();
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    subject: ['', [Validators.required, Validators.pattern(/\S/)]],
    orderId: [''],
    text: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  protected send(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.sent.emit(this.form.getRawValue());
    this.form.reset();
  }
}
