import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavMenu } from '@shared/models/navigation.model';

/** Wide panel under the navbar for one product area. */
@Component({
  selector: 'app-mega-menu',
  imports: [RouterLink],
  templateUrl: './mega-menu.html',
  styleUrl: './mega-menu.css',
})
export class MegaMenu {
  readonly menu = input.required<NavMenu>();
  readonly navigated = output<void>();
}
