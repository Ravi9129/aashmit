import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StoreDetailsService } from '@shared/services/store-details.service';

/** Every way to reach the store. */
@Component({
  selector: 'app-contact-page',
  imports: [Icon, PageHeader, RouterLink],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.css',
})
export class ContactPage {
  protected readonly details = inject(StoreDetailsService).details;
}
