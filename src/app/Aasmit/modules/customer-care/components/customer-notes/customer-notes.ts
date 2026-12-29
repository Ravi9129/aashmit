import { DatePipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { CustomerNote } from '../../models/customer-care.model';

/** Notes only the team can read. */
@Component({
  selector: 'app-customer-notes',
  imports: [DatePipe, FormField],
  templateUrl: './customer-notes.html',
  styleUrl: './customer-notes.css',
})
export class CustomerNotes {
  readonly notes = input.required<readonly CustomerNote[]>();
  readonly added = output<string>();
  protected readonly text = inject(NonNullableFormBuilder).control('', [
    Validators.required,
    Validators.maxLength(500),
  ]);

  protected add(event: Event): void {
    event.preventDefault();
    this.text.markAsTouched();
    if (this.text.invalid) return;
    this.added.emit(this.text.value);
    this.text.reset();
  }
}
