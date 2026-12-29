import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryMenuService } from '@modules/products/categories/services/category-menu.service';
import { PageHeader } from '@shared/components/page-header/page-header';

/** Links to every part of the store. */
@Component({
  selector: 'app-sitemap-page',
  imports: [PageHeader, RouterLink],
  templateUrl: './sitemap-page.html',
  styleUrl: './sitemap-page.css',
})
export class SitemapPage {
  protected readonly groups = inject(CategoryMenuService).allGroups;
}
