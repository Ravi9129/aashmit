import { Component, computed, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { BrandRequestRow } from '@modules/brands/components/brand-request-row/brand-request-row';
import { BrandRequestService } from '@modules/brands/services/brand-request.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';

@Component({
  selector: 'app-seller-brands-page',
  imports: [BrandRequestRow, ConsolePage, EmptyState, FormField, ReactiveFormsModule],
  templateUrl: './seller-brands-page.html',
  styleUrl: './seller-brands-page.css',
})
export class SellerBrandsPage {
  private readonly brandRequest = inject(BrandRequestService);
  protected readonly requests = this.brandRequest.list();
  protected readonly action = new ApiAction();
  private readonly relationships = this.brandRequest.relationships().value;
  protected readonly options = computed(() => [
    { value: '', label: 'Choose one' },
    ...this.relationships().map(({ brandRelationshipId, label }) => ({
      value: `${brandRelationshipId}`,
      label,
    })),
  ]);
  protected readonly form = inject(NonNullableFormBuilder).group({
    brandName: ['', [Validators.required, Validators.pattern(/\S/)]],
    relationship: ['', Validators.required],
    proof: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  protected async send(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { relationship, ...words } = this.form.getRawValue();
    const details = { ...words, brandRelationshipId: Number(relationship) };
    if (await this.action.run(() => this.brandRequest.send(details))) this.form.reset();
    this.requests.reload();
  }
}
