import { UserRole } from '@users/core/models/session.model';
import { Component, input } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SupportDesk } from '../support-desk/support-desk';

/** Support page of sellers, vendors and the delivery team. */

@Component({
  selector: 'app-team-support-page',
  imports: [ConsolePage, SupportDesk],
  templateUrl: './team-support-page.html',
  styleUrl: './team-support-page.css',
})
export class TeamSupportPage {
  /** From the route data. */
  readonly role = input.required<UserRole>();
}
