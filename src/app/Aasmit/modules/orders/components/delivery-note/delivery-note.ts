import { Component, input, output } from '@angular/core';

/** A few words for the courier, for example where the door is. */
@Component({
  selector: 'app-delivery-note',
  templateUrl: './delivery-note.html',
  styleUrl: './delivery-note.css',
})
export class DeliveryNote {
  readonly note = input.required<string>();
  readonly changed = output<string>();
}
