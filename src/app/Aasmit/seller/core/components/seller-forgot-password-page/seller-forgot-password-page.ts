import { Component } from '@angular/core';
import { PasswordReset } from '@users/core/components/password-reset/password-reset';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-seller-forgot-password-page',
  imports: [PasswordReset, TeamAccountFrame],
  templateUrl: './seller-forgot-password-page.html',
  styleUrl: './seller-forgot-password-page.css',
})
export class SellerForgotPasswordPage {}
