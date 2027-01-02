import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { DeliveryMember } from '../../models/delivery-member.model';
import { DeliveryTeamService } from '../../services/delivery-team.service';

/** People of the delivery team. Switching one off ends the sign-in, but keeps the history. */

@Component({
  selector: 'app-delivery-staff-page',
  imports: [ConsolePage, EmptyState, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './delivery-staff-page.html',
  styleUrl: './delivery-staff-page.css',
})
export class DeliveryStaffPage {
  private readonly deliveryTeam = inject(DeliveryTeamService);

  protected readonly members = this.deliveryTeam.members;
  protected readonly problem = signal('');
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
  });

  protected async add(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { name, email } = this.form.getRawValue();
    await this.run(async () => {
      await this.deliveryTeam.add({ fullName: name.trim(), email: email.trim() });
      this.form.reset();
    });
  }

  protected async setActive(member: DeliveryMember, isActive: boolean): Promise<void> {
    await this.run(() => this.deliveryTeam.change({ ...member, isActive }));
  }

  private async run(work: () => Promise<void>): Promise<void> {
    this.problem.set('');
    try {
      await work();
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
      this.members.reload();
    }
  }
}
