import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { PasswordFields } from '../password-fields/password-fields';
import { TestUserService } from '../../services/test-user.service';
import { UserRole } from '../../models/session.model';
import { createPasswordGroup } from '../../utils/password-group';

/** Needs the old password first, so a borrowed phone is not enough. */
@Component({
  selector: 'app-change-password-form',
  imports: [FormField, PasswordFields, ReactiveFormsModule],
  templateUrl: './change-password-form.html',
  styleUrl: './change-password-form.css',
})
export class ChangePasswordForm {
  private readonly testUser = inject(TestUserService);
  readonly role = input.required<UserRole>();
  readonly email = input.required<string>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    current: ['', Validators.required],
    passwords: createPasswordGroup(),
  });
  protected readonly result = signal<'saved' | 'wrong' | null>(null);

  protected save(): void {
    this.form.markAllAsTouched();
    this.result.set(null);
    if (this.form.invalid) return;
    const { current, passwords } = this.form.getRawValue();
    if (!this.testUser.find(this.role(), this.email(), current)) {
      this.result.set('wrong');
      return;
    }
    this.testUser.setPassword(this.role(), this.email(), passwords.password);
    this.form.reset();
    this.result.set('saved');
  }
}
