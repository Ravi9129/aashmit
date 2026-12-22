import { Component } from '@angular/core';
import { PasswordReset } from '@users/core/components/password-reset/password-reset';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-logistic-forgot-password-page',
  imports: [PasswordReset, TeamAccountFrame],
  templateUrl: './logistic-forgot-password-page.html',
  styleUrl: './logistic-forgot-password-page.css',
})
export class LogisticForgotPasswordPage {}
