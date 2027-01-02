import { Component, input, output } from '@angular/core';
import { FONT_PAIRS, TEXT_SIZES } from '../../data/font-pairs.data';
import { StoreAppearance, TextSize } from '../../models/store-appearance.model';

/** Fonts for headings and text, and the size of all words. */
@Component({
  selector: 'app-font-picker',
  templateUrl: './font-picker.html',
  styleUrl: './font-picker.css',
})
export class FontPicker {
  readonly fontPairId = input.required<string>();
  readonly textSize = input.required<TextSize>();
  readonly changed = output<Partial<Pick<StoreAppearance, 'fontPairId' | 'textSize'>>>();
  protected readonly pairs = FONT_PAIRS;
  protected readonly sizes = TEXT_SIZES;
}
