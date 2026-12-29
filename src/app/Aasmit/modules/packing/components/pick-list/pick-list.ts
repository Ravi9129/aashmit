import { DOCUMENT } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { PickItem } from '../../models/pick-item.model';

/** What to take from the shelves for all orders together. Can be printed. */
@Component({
  selector: 'app-pick-list',
  templateUrl: './pick-list.html',
  styleUrl: './pick-list.css',
})
export class PickList {
  private readonly document = inject(DOCUMENT);
  readonly items = input.required<readonly PickItem[]>();

  protected print(): void {
    this.document.defaultView?.print();
  }
}
