import { Component, input } from '@angular/core';
import { BadgeTone } from '../../models/badge.model';

/** Small coloured label. The text always says the status, so colour is never the only sign. */

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.css',
})
export class StatusBadge {
  readonly label = input.required<string>();
  readonly tone = input<BadgeTone>('neutral');
}
