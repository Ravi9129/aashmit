import { Component } from '@angular/core';
import { SupportDesk } from '@modules/support/components/support-desk/support-desk';
import { PageHeader } from '@shared/components/page-header/page-header';

/** Support page of shoppers. */

@Component({
  selector: 'app-support-page',
  imports: [PageHeader, SupportDesk],
  templateUrl: './support-page.html',
  styleUrl: './support-page.css',
})
export class SupportPage {
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
}
