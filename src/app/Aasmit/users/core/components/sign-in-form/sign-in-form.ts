import { Component, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FormField } from '@shared/components/form-field/form-field';
import { forgotPasswordPath, pathAfterSignIn } from '../../utils/account-paths';
import { UserRole } from '../../models/session.model';
import { TestUser } from '../../models/test-user.model';
import { SessionService } from '../../services/session.service';
import { TestUserService } from '../../services/test-user.service';
import { TestUserList } from './sections/test-user-list/test-user-list';

/** Email and password of one role. Each role has its own sign-in page around this form. */

@Component({
  selector: 'app-sign-in-form',
  imports: [RouterLink, FormField, ReactiveFormsModule, TestUserList],
  templateUrl: './sign-in-form.html',
  styleUrl: './sign-in-form.css',
})
export class SignInForm {
  private readonly testUser = inject(TestUserService);
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly role = input.required<UserRole>();
  /** Where to go afterwards. */
  readonly returnUrl = input<string>();

  protected readonly users = computed(() =>
    this.testUser.users().filter(({ role }) => role === this.role()),
  );
  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  protected readonly forgotPath = computed(() => forgotPasswordPath(this.role()));
  protected readonly isWrong = signal(false);

  protected choose({ email, password }: TestUser): void {
    this.form.setValue({ email, password });
    this.isWrong.set(false);
  }

  protected signIn(): void {
    this.form.markAllAsTouched();
    this.isWrong.set(false);
    if (this.form.invalid) return;
    const { email, password } = this.form.getRawValue();
    const user = this.testUser.find(this.role(), email, password);
    if (!user) {
      this.isWrong.set(true);
      return;
    }
    this.session.signIn(user);
    void this.router.navigateByUrl(pathAfterSignIn(this.role(), this.returnUrl()));
  }
}
