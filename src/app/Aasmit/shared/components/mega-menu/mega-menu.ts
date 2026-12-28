import { NgTemplateOutlet } from '@angular/common';
import { Component, input, output, TemplateRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavLink, NavMenu } from '@shared/models/navigation.model';

/** Small panel under a navbar item with the links of one product area. */
@Component({
  selector: 'app-mega-menu',
  imports: [NgTemplateOutlet, RouterLink],
  templateUrl: './mega-menu.html',
  styleUrl: './mega-menu.css',
})
export class MegaMenu {
  readonly menu = input.required<NavMenu>();
  /** Draws the small picture of a link. */
  readonly linkPicture = input<TemplateRef<{ $implicit: NavLink }>>();
  readonly navigated = output<void>();
}
