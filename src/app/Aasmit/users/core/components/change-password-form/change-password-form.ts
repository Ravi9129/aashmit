import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { FormField } from '@shared/components/form-field/form-field';
import { UserRole } from '../../models/session.model';
import { AuthService } from '../../services/auth.service';
import { createPasswordGroup } from '../../utils/password-group';
import { PasswordFields } from '../password-fields/password-fields';

/** Needs the old password first, so a borrowed phone is not enough. */

@Component({
  selector: 'app-change-password-form',
  imports: [FormField, PasswordFields, ReactiveFormsModule],
  templateUrl: './change-password-form.html',
  styleUrl: './change-password-form.css',
})
export class ChangePasswordForm {
  private readonly auth = inject(AuthService);

  readonly role = input.required<UserRole>();
  readonly email = input.required<string>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    current: ['', Validators.required],
    passwords: createPasswordGroup(),
  });
  protected readonly isBusy = signal(false);
  protected readonly isSaved = signal(false);
  protected readonly problem = signal('');

  protected async save(): Promise<void> {
    this.form.markAllAsTouched();
    this.isSaved.set(false);
    this.problem.set('');
    if (this.form.invalid || this.isBusy()) return;
    const { current, passwords } = this.form.getRawValue();
    this.isBusy.set(true);
    try {
      await this.auth.changePassword(this.role(), this.email(), current, passwords.password);
      this.form.reset();
      this.isSaved.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    } finally {
      this.isBusy.set(false);
    }
  }
}
