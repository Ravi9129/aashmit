import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SITE_GROUPS } from '@shared/data/navigation.data';

/** Links to every part of the store. */
@Component({
  selector: 'app-sitemap-page',
  imports: [PageHeader, RouterLink],
  templateUrl: './sitemap-page.html',
  styleUrl: './sitemap-page.css',
})
export class SitemapPage {
  protected readonly groups = SITE_GROUPS;
}
