import { Component } from '@angular/core';
import { PasswordReset } from '@users/core/components/password-reset/password-reset';
import { TeamAccountFrame } from '@users/core/components/team-account-frame/team-account-frame';

@Component({
  selector: 'app-master-forgot-password-page',
  imports: [PasswordReset, TeamAccountFrame],
  templateUrl: './master-forgot-password-page.html',
  styleUrl: './master-forgot-password-page.css',
})
export class MasterForgotPasswordPage {}
