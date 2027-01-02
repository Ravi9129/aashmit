import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StoreAppearance } from '../../models/store-appearance.model';
import { AppearanceService } from '../../services/appearance.service';
import { FontPicker } from '../font-picker/font-picker';
import { LogoEditor } from '../logo-editor/logo-editor';
import { ThemeColorsForm } from '../theme-colors-form/theme-colors-form';
import { ThemePicker } from '../theme-picker/theme-picker';

/** Logo, colours and fonts of the whole store. */
@Component({
  selector: 'app-appearance-page',
  imports: [ConsolePage, FontPicker, LogoEditor, RouterLink, ThemeColorsForm, ThemePicker],
  templateUrl: './appearance-page.html',
  styleUrl: './appearance-page.css',
})
export class AppearancePage {
  private readonly appearanceService = inject(AppearanceService);
  protected readonly appearance = this.appearanceService.appearance;
  protected readonly message = signal('');

  protected change(changes: Partial<StoreAppearance>): void {
    this.appearanceService.update(changes);
    this.message.set('Saved. The store uses it now.');
  }
}
