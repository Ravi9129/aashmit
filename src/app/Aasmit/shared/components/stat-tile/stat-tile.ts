import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** One number on a dashboard, linking to the page behind it. */

@Component({
  selector: 'app-stat-tile',
  imports: [RouterLink],
  templateUrl: './stat-tile.html',
  styleUrl: './stat-tile.css',
})
export class StatTile {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly path = input.required<string>();
}
