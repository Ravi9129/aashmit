import { Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { PictureField } from '@shared/components/picture-field/picture-field';
import { StoreAppearance } from '../../models/store-appearance.model';

type LogoChanges = Partial<Pick<StoreAppearance, 'logoUrl' | 'lightLogoUrl' | 'tagline'>>;

/** Logo for light and dark backgrounds, and the line under it in the footer. */
@Component({
  selector: 'app-logo-editor',
  imports: [FormField, PictureField, ReactiveFormsModule],
  templateUrl: './logo-editor.html',
  styleUrl: './logo-editor.css',
})
export class LogoEditor {
  readonly appearance = input.required<StoreAppearance>();
  readonly changed = output<LogoChanges>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    tagline: ['', Validators.maxLength(60)],
  });

  constructor() {
    effect(() => this.form.setValue({ tagline: this.appearance().tagline }));
  }

  protected saveTagline(): void {
    if (this.form.valid) this.changed.emit({ tagline: this.form.getRawValue().tagline.trim() });
  }
}
