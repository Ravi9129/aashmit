import { Component, effect, input, output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';

/** One text box with a save button. */

@Component({
  selector: 'app-reply-form',
  imports: [FormField],
  templateUrl: './reply-form.html',
  styleUrl: './reply-form.css',
})
export class ReplyForm {
  readonly label = input.required<string>();
  readonly text = input.required<string>();
  readonly saved = output<string>();
  protected readonly control = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/)],
  });

  constructor() {
    effect(() => this.control.setValue(this.text()));
  }

  protected save(event: Event): void {
    event.preventDefault();
    this.control.markAsTouched();
    if (this.control.valid) this.saved.emit(this.control.value.trim());
  }
}
