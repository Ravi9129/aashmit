import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Look of the sign-in and forgotten password pages of the team areas. */

@Component({
  selector: 'app-team-account-frame',
  imports: [RouterLink],
  templateUrl: './team-account-frame.html',
  styleUrl: './team-account-frame.css',
})
export class TeamAccountFrame {
  readonly heading = input.required<string>();
  readonly description = input.required<string>();
}
