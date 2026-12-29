import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavGroup } from '@shared/models/navigation.model';
import { Drawer } from '../drawer/drawer';

@Component({
  selector: 'app-mobile-menu',
  imports: [Drawer, RouterLink],
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.css',
})
export class MobileMenu {
  readonly groups = input.required<readonly NavGroup[]>();
  readonly open = input.required<boolean>();
  readonly closed = output<void>();
}
