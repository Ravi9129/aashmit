import { Component, input, output } from '@angular/core';

/** Saves the bank or UPI reference of a payment that was made outside this site. */

@Component({
  selector: 'app-reference-form',
  templateUrl: './reference-form.html',
  styleUrl: './reference-form.css',
})
export class ReferenceForm {
  readonly label = input('Bank reference');
  readonly actionLabel = input.required<string>();
  readonly saved = output<string>();

  protected save(event: Event, field: HTMLInputElement): void {
    event.preventDefault();
    const reference = field.value.trim();
    if (reference) this.saved.emit(reference);
  }
}
