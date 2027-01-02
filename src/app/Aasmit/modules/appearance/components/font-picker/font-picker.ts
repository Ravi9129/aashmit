import { Component, input, output } from '@angular/core';
import { TEXT_SIZES } from '../../data/default-appearance.data';
import { FontPair, StoreAppearance, TextSize } from '../../models/store-appearance.model';

/** Fonts for headings and text, and the size of all words. */
@Component({
  selector: 'app-font-picker',
  templateUrl: './font-picker.html',
  styleUrl: './font-picker.css',
})
export class FontPicker {
  readonly pairs = input.required<readonly FontPair[]>();
  readonly fontPairId = input.required<number>();
  readonly textSize = input.required<TextSize>();
  readonly changed = output<Partial<Pick<StoreAppearance, 'fontPair' | 'textSize'>>>();

  protected readonly sizes = TEXT_SIZES;
}
