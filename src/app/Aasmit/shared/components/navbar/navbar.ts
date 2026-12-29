import { Component, ElementRef, inject, input, output, signal, TemplateRef } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PRIMARY_LINKS } from '@shared/data/navigation.data';
import { NavGroup, NavLink, NavMenu } from '@shared/models/navigation.model';
import { BrandLogo } from '../brand-logo/brand-logo';
import { Icon } from '../icon/icon';
import { MegaMenu } from '../mega-menu/mega-menu';
import { MobileMenu } from '../mobile-menu/mobile-menu';

@Component({
  selector: 'app-navbar',
  imports: [BrandLogo, Icon, MegaMenu, MobileMenu, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: {
    '(mouseleave)': 'closeMenu()',
    '(keydown.escape)': 'closeMenu()',
    '(document:click)': 'closeWhenOutside($event.target)',
    '(focusout)': 'closeWhenOutside($event.relatedTarget)',
  },
})
export class Navbar {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly menus = input.required<readonly NavMenu[]>();
  /** Links of the menu on phones. */
  readonly groups = input.required<readonly NavGroup[]>();
  readonly bagCount = input.required<number>();
  readonly savedCount = input.required<number>();
  readonly unreadCount = input(0);
  /** Draws the small picture of a menu link. */
  readonly linkPicture = input<TemplateRef<{ $implicit: NavLink }>>();
  readonly bagOpened = output<void>();

  protected readonly links = PRIMARY_LINKS;
  protected readonly isMobileMenuOpen = signal(false);
  protected readonly openLabel = signal<string | null>(null);
  private openedByHover = false;

  protected openOnHover(label: string, event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;
    this.openedByHover = true;
    this.openLabel.set(label);
  }

  /** Hovering already opened the menu, so a mouse click must not close it again. */
  protected toggleMenu(label: string): void {
    if (this.openedByHover) return;
    this.openLabel.update((current) => (current === label ? null : label));
  }

  protected closeMenu(): void {
    this.openedByHover = false;
    this.openLabel.set(null);
  }

  protected closeWhenOutside(target: EventTarget | null): void {
    if (target instanceof Node && !this.element.contains(target)) this.closeMenu();
  }
}
