import { Component, computed, inject, input } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ChangePasswordForm } from '@users/core/components/change-password-form/change-password-form';
import { UserRole } from '@users/core/models/session.model';
import { SessionService } from '@users/core/services/session.service';
import { TestUserService } from '@users/core/services/test-user.service';

/** Own sign-in of a seller, vendor, delivery person or master: who it is, and the password. */
@Component({
  selector: 'app-team-account-page',
  imports: [ChangePasswordForm, ConsolePage],
  templateUrl: './team-account-page.html',
  styleUrl: './team-account-page.css',
})
export class TeamAccountPage {
  private readonly sessionService = inject(SessionService);
  private readonly testUser = inject(TestUserService);

  /** From the route data. */
  readonly role = input.required<UserRole>();
  protected readonly account = computed(() => {
    const session = this.sessionService.sessionOf(this.role());
    return this.testUser
      .users()
      .find(({ role, accountId }) => role === this.role() && accountId === session?.accountId);
  });
}
