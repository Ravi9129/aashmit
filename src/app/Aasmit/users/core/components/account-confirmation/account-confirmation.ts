import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';

/** Shown when an account step is finished. */

@Component({
  selector: 'app-account-confirmation',
  imports: [Icon, RouterLink],
  templateUrl: './account-confirmation.html',
  styleUrl: './account-confirmation.css',
})
export class AccountConfirmation {
  readonly heading = input.required<string>();
  readonly text = input.required<string>();
  readonly actionLabel = input.required<string>();
  /** May have query parameters. */
  readonly path = input.required<string>();
  private readonly router = inject(Router);
  protected readonly link = computed(() => this.router.parseUrl(this.path()));
}
