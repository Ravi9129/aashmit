import { Component, computed, input } from '@angular/core';
import { code39 } from '../../utils/code39';

/** Order number as bars for the scanner of a courier. */
@Component({
  selector: 'app-parcel-barcode',
  templateUrl: './parcel-barcode.html',
  styleUrl: './parcel-barcode.css',
})
export class ParcelBarcode {
  readonly text = input.required<string>();
  protected readonly barcode = computed(() => code39(this.text()));
}
