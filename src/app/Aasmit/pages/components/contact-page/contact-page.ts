import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SITE_CONFIG } from '@shared/data/site.config';

/** Every way to reach the store. */
@Component({
  selector: 'app-contact-page',
  imports: [Icon, PageHeader, RouterLink],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.css',
})
export class ContactPage {
  protected readonly site = SITE_CONFIG;
}
