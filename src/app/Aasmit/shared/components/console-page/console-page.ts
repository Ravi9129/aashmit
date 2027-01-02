import { Component, input } from '@angular/core';

/** Heading and white panel of a page in a team area. Buttons marked `actions` sit beside the heading. */
@Component({
  selector: 'app-console-page',
  templateUrl: './console-page.html',
  styleUrl: './console-page.css',
})
export class ConsolePage {
  readonly heading = input.required<string>();
  readonly description = input<string>();
  /** What the API refused, or why the page could not load. */
  readonly problem = input('');
}
