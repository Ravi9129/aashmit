import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TOP_LINKS } from '../../data/navigation.data';

@Component({
  selector: 'app-announcement-bar',
  imports: [RouterLink],
  templateUrl: './announcement-bar.html',
  styleUrl: './announcement-bar.css',
})
export class AnnouncementBar {
  readonly message = input.required<string>();
  protected readonly links = TOP_LINKS;
}
