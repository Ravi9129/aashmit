import { Component, computed, input, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConsoleLink } from '../../models/console-link.model';
import { BrandLogo } from '../brand-logo/brand-logo';
import { Icon } from '../icon/icon';

/** Menus with more links than this get a search field. */
const LONG_MENU = 16;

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

  protected readonly search = signal('');
  protected readonly isLong = computed(() => this.links().length > LONG_MENU);
  protected readonly visibleLinks = computed(() => {
    const words = this.search().trim().toLowerCase();
    return this.links()
      .filter(({ label, group }) => `${label} ${group ?? ''}`.toLowerCase().includes(words))
      .map((link, index, links) => ({
        ...link,
        heading: link.group === links[index - 1]?.group ? undefined : link.group,
      }));
  });

  /** The menu scrolls by itself, so the open page could be out of sight. */
  protected show(item: HTMLElement): void {
    item.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }
}
