import { Component } from '@angular/core';
import { PageHeader } from '@shared/components/page-header/page-header';
import { PasswordReset } from '../password-reset/password-reset';

/** Forgotten password of shoppers. */

@Component({
  selector: 'app-forgot-password-page',
  imports: [PageHeader, PasswordReset],
  templateUrl: './forgot-password-page.html',
  styleUrl: './forgot-password-page.css',
})
export class ForgotPasswordPage {}
