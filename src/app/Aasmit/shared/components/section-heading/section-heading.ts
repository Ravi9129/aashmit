import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.css',
})
export class SectionHeading {
  readonly heading = input.required<string>();
  /** Use the same value as `aria-labelledby` on the surrounding section. */
  readonly headingId = input.required<string>();
  readonly description = input<string>();
}
