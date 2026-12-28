import { Component, computed, effect, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SelectOption } from '../../models/select-option.model';

let nextId = 0;

/** Label, field and error message in one. Works with a text, number, date, long text or list. */

@Component({
  selector: 'app-form-field',
  imports: [ReactiveFormsModule],
  templateUrl: './form-field.html',
  styleUrl: './form-field.css',
})
export class FormField {
  readonly label = input.required<string>();
  readonly control = input.required<FormControl>();
  readonly type = input<
    | 'text'
    | 'password'
    | 'tel'
    | 'email'
    | 'number'
    | 'date'
    | 'datetime-local'
    | 'color'
    | 'textarea'
    | 'select'
  >('text');
  readonly options = input<readonly SelectOption[]>([]);
  readonly hint = input<string>();
  readonly autocomplete = input('off');

  protected readonly id = `field-${nextId++}`;
  private readonly version = signal(0);

  protected readonly error = computed(() => {
    this.version();
    const { errors, touched } = this.control();
    if (!errors || !touched) return '';
    if (errors['required']) return `${this.label()} is needed.`;
    if (errors['min']) return `Enter ${errors['min'].min} or more.`;
    if (errors['max']) return `Enter ${errors['max'].max} or less.`;
    return this.hint() ? `Check this: ${this.hint()}` : 'Check this value.';
  });

  constructor() {
    // The form can change outside this component, for example when it is submitted.
    effect((onCleanup) => {
      const changes = this.control().events.subscribe(() => this.version.update((v) => v + 1));
      onCleanup(() => changes.unsubscribe());
    });
  }
}
