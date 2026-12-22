import { Component, input } from '@angular/core';
import { NavLink } from '@shared/models/navigation.model';
import { Breadcrumb } from '../breadcrumb/breadcrumb';

/** Top of every page except the home page. Extra content, such as buttons, goes inside the tag. */
@Component({
  selector: 'app-page-header',
  imports: [Breadcrumb],
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly description = input<string>();
  /** Pages between Home and this one. */
  readonly parents = input<readonly NavLink[]>([]);
}
