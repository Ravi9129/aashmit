import { Component, input } from '@angular/core';
import { SignInForm } from '@users/core/components/sign-in-form/sign-in-form';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-master-sign-in-page',
  imports: [SignInForm, TeamAccountFrame],
  templateUrl: './master-sign-in-page.html',
  styleUrl: './master-sign-in-page.css',
})
export class MasterSignInPage {
  readonly returnUrl = input<string>();
}
