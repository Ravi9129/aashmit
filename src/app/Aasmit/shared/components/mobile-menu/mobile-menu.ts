import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_GROUPS } from '@shared/data/navigation.data';
import { Drawer } from '../drawer/drawer';
import { SearchForm } from '../search-form/search-form';

@Component({
  selector: 'app-mobile-menu',
  imports: [Drawer, RouterLink, SearchForm],
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.css',
})
export class MobileMenu {
  readonly open = input.required<boolean>();
  readonly closed = output<void>();
  protected readonly groups = SITE_GROUPS;
}
