import { Component, input, output } from '@angular/core';
import { THEMES } from '../../data/themes.data';
import { ThemeColors } from '../../models/store-appearance.model';
import { isSameTheme } from '../../utils/theme-variables';

/** Ready-made colour sets. */
@Component({
  selector: 'app-theme-picker',
  templateUrl: './theme-picker.html',
  styleUrl: './theme-picker.css',
})
export class ThemePicker {
  readonly colors = input.required<ThemeColors>();
  readonly chosen = output<ThemeColors>();
  protected readonly themes = THEMES;
  protected readonly isSameTheme = isSameTheme;
}
