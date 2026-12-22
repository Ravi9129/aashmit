import { Component, input } from '@angular/core';
import { SignInForm } from '@users/core/components/sign-in-form/sign-in-form';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-logistic-sign-in-page',
  imports: [SignInForm, TeamAccountFrame],
  templateUrl: './logistic-sign-in-page.html',
  styleUrl: './logistic-sign-in-page.css',
})
export class LogisticSignInPage {
  readonly returnUrl = input<string>();
}
