import { Component, input, output } from '@angular/core';
import { Theme, ThemeColors } from '../../models/store-appearance.model';
import { colorsOf, isSameTheme } from '../../utils/theme-variables';

/** Ready-made colour sets. */
@Component({
  selector: 'app-theme-picker',
  templateUrl: './theme-picker.html',
  styleUrl: './theme-picker.css',
})
export class ThemePicker {
  readonly themes = input.required<readonly Theme[]>();
  readonly colors = input.required<ThemeColors>();
  readonly chosen = output<ThemeColors>();

  protected readonly colorsOf = colorsOf;
  protected readonly isSameTheme = isSameTheme;
}
