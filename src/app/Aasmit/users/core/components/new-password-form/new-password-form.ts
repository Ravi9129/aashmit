import { Component, output } from '@angular/core';
import { createPasswordGroup } from '../../utils/password-group';
import { PasswordFields } from '../password-fields/password-fields';

/** Last step after a forgotten password. */

@Component({
  selector: 'app-new-password-form',
  imports: [PasswordFields],
  templateUrl: './new-password-form.html',
  styleUrl: './new-password-form.css',
})
export class NewPasswordForm {
  readonly saved = output<string>();
  protected readonly group = createPasswordGroup();

  protected save(event: Event): void {
    event.preventDefault();
    this.group.markAllAsTouched();
    if (this.group.valid) this.saved.emit(this.group.getRawValue().password);
  }
}
