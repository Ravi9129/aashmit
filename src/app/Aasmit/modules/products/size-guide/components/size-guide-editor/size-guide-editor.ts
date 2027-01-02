import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { FormField } from '@shared/components/form-field/form-field';
import { SizeGuideRecord } from '../../models/size-guide.model';
import { SizeGuideService } from '../../services/size-guide.service';
import { toSizeGuideText, readSizeGuide } from '../../utils/size-guide-text';

/** The master team writes the size tables here, one line for each size. */
@Component({
  selector: 'app-size-guide-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './size-guide-editor.html',
  styleUrl: './size-guide-editor.css',
})
export class SizeGuideEditor {
  private readonly sizeGuide = inject(SizeGuideService);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly guides = this.sizeGuide.guides;
  protected readonly action = new ApiAction();
  protected readonly edited = signal<SizeGuideRecord | undefined>(undefined);
  protected readonly heading = computed(() =>
    this.edited() ? `Change ${this.edited()!.label}` : 'Add a size guide',
  );
  protected readonly form = this.fb.group({
    label: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(30)]],
    table: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  protected edit(guide: SizeGuideRecord | undefined): void {
    this.edited.set(guide);
    this.form.reset(guide && { label: guide.label, table: toSizeGuideText(guide) });
  }

  protected async save(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { label, table } = this.form.getRawValue();
    const isSaved = await this.action.run(() =>
      this.sizeGuide.save({ label, ...readSizeGuide(table) }, this.edited()?.sizeGuideId),
    );
    if (isSaved) this.edit(undefined);
  }
}
