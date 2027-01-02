import { Component, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { apiErrorMessage, isApiStatus } from '@shared/api/utils/api-error';
import { FormField } from '@shared/components/form-field/form-field';
import { UserRole } from '../../models/session.model';
import { AuthService } from '../../services/auth.service';
import { forgotPasswordPath, pathAfterSignIn } from '../../utils/account-paths';

/** Email and password of one role. Each role has its own sign-in page around this form. */

@Component({
  selector: 'app-sign-in-form',
  imports: [RouterLink, FormField, ReactiveFormsModule],
  templateUrl: './sign-in-form.html',
  styleUrl: './sign-in-form.css',
})
export class SignInForm {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly role = input.required<UserRole>();
  /** Where to go afterwards. */
  readonly returnUrl = input<string>();

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  protected readonly forgotPath = computed(() => forgotPasswordPath(this.role()));
  protected readonly isBusy = signal(false);
  protected readonly problem = signal('');

  protected async signIn(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.isBusy()) return;
    const { email, password } = this.form.getRawValue();
    this.problem.set('');
    this.isBusy.set(true);
    try {
      await this.auth.signIn(this.role(), email, password);
      await this.router.navigateByUrl(pathAfterSignIn(this.role(), this.returnUrl()));
    } catch (error) {
      this.problem.set(
        isApiStatus(error, 401)
          ? 'The email or password is wrong for this sign-in.'
          : apiErrorMessage(error),
      );
    } finally {
      this.isBusy.set(false);
    }
  }
}
