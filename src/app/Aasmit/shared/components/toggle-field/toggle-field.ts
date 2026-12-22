import { Component, input, output } from '@angular/core';

/** On and off switch with an explanation. */

@Component({
  selector: 'app-toggle-field',
  templateUrl: './toggle-field.html',
  styleUrl: './toggle-field.css',
})
export class ToggleField {
  readonly label = input.required<string>();
  readonly hint = input<string>();
  readonly checked = input.required<boolean>();
  readonly changed = output<boolean>();
}
