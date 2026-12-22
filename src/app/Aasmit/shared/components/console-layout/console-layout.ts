import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConsoleLink } from '../../models/console-link.model';
import { BrandLogo } from '../brand-logo/brand-logo';
import { Icon } from '../icon/icon';

/** Side menu and content for the seller, vendor, logistic and master areas. */

@Component({
  selector: 'app-console-layout',
  imports: [BrandLogo, Icon, RouterLink, RouterLinkActive],
  templateUrl: './console-layout.html',
  styleUrl: './console-layout.css',
})
export class ConsoleLayout {
  readonly area = input.required<string>();
  readonly accountName = input.required<string>();
  /** The first link is the start page of the area. */
  readonly links = input.required<readonly ConsoleLink[]>();
  readonly signedOut = output<void>();
}
