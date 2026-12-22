import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SignInForm } from '@users/core/components/sign-in-form/sign-in-form';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-seller-sign-in-page',
  imports: [RouterLink, SignInForm, TeamAccountFrame],
  templateUrl: './seller-sign-in-page.html',
  styleUrl: './seller-sign-in-page.css',
})
export class SellerSignInPage {
  readonly returnUrl = input<string>();
}
