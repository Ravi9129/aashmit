import { Component, input } from '@angular/core';

/** Shown instead of an empty list. A button or link can go inside the tag. */

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  readonly heading = input.required<string>();
  readonly text = input<string>();
}
