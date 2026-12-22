import { Component } from '@angular/core';
import { PasswordReset } from '@users/core/components/password-reset/password-reset';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-vendor-forgot-password-page',
  imports: [PasswordReset, TeamAccountFrame],
  templateUrl: './vendor-forgot-password-page.html',
  styleUrl: './vendor-forgot-password-page.css',
})
export class VendorForgotPasswordPage {}
