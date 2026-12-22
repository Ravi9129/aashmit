import { Component, input } from '@angular/core';
import { FormField } from '@shared/components/form-field/form-field';
import { PasswordGroup } from '../../utils/password-group';

/** A new password, typed twice. */

@Component({
  selector: 'app-password-fields',
  imports: [FormField],
  templateUrl: './password-fields.html',
  styleUrl: './password-fields.css',
})
export class PasswordFields {
  readonly group = input.required<PasswordGroup>();
}
