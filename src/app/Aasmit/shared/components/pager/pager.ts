import { Component, computed, input, model } from '@angular/core';

/** Buttons to the earlier and the next page of a long list. */
@Component({
  selector: 'app-pager',
  templateUrl: './pager.html',
  styleUrl: './pager.css',
})
export class Pager {
  /** Number of records on all pages together. */
  readonly total = input.required<number>();
  readonly pageSize = input.required<number>();
  /** Counted from 1. */
  readonly page = model.required<number>();
  protected readonly pages = computed(() => Math.ceil(this.total() / this.pageSize()));
}
