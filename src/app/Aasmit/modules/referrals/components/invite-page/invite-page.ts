import { DecimalPipe, DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { PageHeader } from '@shared/components/page-header/page-header';
import { ReferralService } from '../../services/referral.service';

/** The invite code of the shopper, how it works and who joined. */
@Component({
  selector: 'app-invite-page',
  imports: [DecimalPipe, PageHeader],
  templateUrl: './invite-page.html',
  styleUrl: './invite-page.css',
})
export class InvitePage {
  private readonly invites = inject(ReferralService).invites.value;
  private readonly window = inject(DOCUMENT).defaultView;

  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly amount = computed(() => this.invites().amount);
  protected readonly code = computed(() => this.invites().code);
  protected readonly rewards = computed(() => this.invites().rewards);
  protected readonly isCopied = signal(false);

  protected share(): void {
    const url = `${this.window?.location.origin}/sign-up?invite=${this.code()}`;
    const text = `Join Aasmit with my code ${this.code()}. We both get ₹${this.amount()}.`;
    const navigator = this.window?.navigator;
    if (navigator?.share) {
      // Closing the share window is not a problem.
      void navigator.share({ text, url }).catch(() => undefined);
      return;
    }
    void navigator?.clipboard?.writeText(`${text} ${url}`).then(() => this.isCopied.set(true));
  }
}
