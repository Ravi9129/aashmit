import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';
import { createId } from '@shared/utils/create-id';
import { SessionService } from '@users/core/services/session.service';
import { TestUserService } from '@users/core/services/test-user.service';

/** Sign-ins of the delivery team. The master team adds and removes them. */
@Component({
  selector: 'app-delivery-staff-page',
  imports: [ConsolePage, EmptyState, FormField, ReactiveFormsModule],
  templateUrl: './delivery-staff-page.html',
  styleUrl: './delivery-staff-page.css',
})
export class DeliveryStaffPage {
  private readonly testUser = inject(TestUserService);
  private readonly session = inject(SessionService);

  protected readonly members = computed(() =>
    this.testUser.users().filter(({ role }) => role === 'logistic'),
  );
  protected readonly removingId = signal<string | null>(null);
  protected readonly problem = signal('');
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
  });

  protected add(): void {
    this.form.markAllAsTouched();
    this.problem.set('');
    if (this.form.invalid) return;
    const { name, email } = this.form.getRawValue();
    const isAdded = this.testUser.add(
      { role: 'logistic', name: name.trim(), accountId: createId('DEL') },
      email,
    );
    if (isAdded) this.form.reset();
    else this.problem.set('This email already has a delivery account.');
  }

  protected remove(id: string, accountId: string): void {
    this.testUser.remove(id);
    this.removingId.set(null);
    if (this.session.sessionOf('logistic')?.accountId === accountId) {
      this.session.signOut('logistic');
    }
  }
}
