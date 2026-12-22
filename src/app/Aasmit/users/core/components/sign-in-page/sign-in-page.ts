import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SignInForm } from '../sign-in-form/sign-in-form';
import { TestDataPanel } from './sections/test-data-panel/test-data-panel';

/** Sign-in of shoppers. The team areas have their own pages. */

/** From the address: where to go afterwards. */
@Component({
  selector: 'app-sign-in-page',
  imports: [PageHeader, RouterLink, SignInForm, TestDataPanel],
  templateUrl: './sign-in-page.html',
  styleUrl: './sign-in-page.css',
})
export class SignInPage {
  readonly returnUrl = input<string>();
}
