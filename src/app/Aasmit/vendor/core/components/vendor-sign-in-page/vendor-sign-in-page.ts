import { Component, input } from '@angular/core';
import { SignInForm } from '@users/core/components/sign-in-form/sign-in-form';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-vendor-sign-in-page',
  imports: [SignInForm, TeamAccountFrame],
  templateUrl: './vendor-sign-in-page.html',
  styleUrl: './vendor-sign-in-page.css',
})
export class VendorSignInPage {
  readonly returnUrl = input<string>();
}
