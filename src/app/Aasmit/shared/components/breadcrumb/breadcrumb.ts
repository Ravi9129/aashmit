import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavLink } from '../../models/navigation.model';

/** Path from the home page to this one. */

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterLink],
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.css',
})
export class Breadcrumb {
  readonly parents = input.required<readonly NavLink[]>();
  readonly current = input.required<string>();
}
