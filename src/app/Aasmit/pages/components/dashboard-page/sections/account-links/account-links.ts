import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon, IconName } from '@shared/components/icon/icon';

export interface AccountLink {
  icon: IconName;
  label: string;
  /** What is behind the link now, for example "2 orders". */
  detail: string;
  path: string;
  fragment?: string;
}

/** Every part of the account, each with its current state. */
@Component({
  selector: 'app-account-links',
  imports: [Icon, RouterLink],
  templateUrl: './account-links.html',
  styleUrl: './account-links.css',
})
export class AccountLinks {
  readonly links = input.required<readonly AccountLink[]>();
}
