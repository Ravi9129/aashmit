import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StoreAppearance, ThemeColors } from '../../models/store-appearance.model';
import { AppearanceService } from '../../services/appearance.service';
import { colorsOf } from '../../utils/theme-variables';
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
  protected readonly colors = computed(() => colorsOf(this.appearance()));
  protected readonly choices = this.appearanceService.choices();
  protected readonly action = new ApiAction();
  protected readonly message = signal('');

  protected async change(changes: Partial<StoreAppearance>): Promise<void> {
    this.message.set('');
    const isSaved = await this.action.run(() => this.appearanceService.change(changes));
    if (isSaved) this.message.set('Saved. The store uses it now.');
  }

  protected changeColors({ main, accent, background }: ThemeColors): Promise<void> {
    return this.change({ mainColor: main, accentColor: accent, backgroundColor: background });
  }
}
