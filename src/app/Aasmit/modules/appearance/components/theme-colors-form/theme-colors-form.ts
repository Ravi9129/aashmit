import { Component, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { ThemeColors } from '../../models/store-appearance.model';
import { themeProblem } from '../../utils/theme-variables';

/** Three own colours. Colours that make words hard to read are refused. */
@Component({
  selector: 'app-theme-colors-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './theme-colors-form.html',
  styleUrl: './theme-colors-form.css',
})
export class ThemeColorsForm {
  readonly colors = input.required<ThemeColors>();
  readonly saved = output<ThemeColors>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    main: [''],
    accent: [''],
    background: [''],
  });
  protected readonly problem = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.form.setValue({ ...this.colors() });
      this.problem.set(null);
    });
  }

  protected save(): void {
    const colors = this.form.getRawValue();
    this.problem.set(themeProblem(colors));
    if (!this.problem()) this.saved.emit(colors);
  }
}
