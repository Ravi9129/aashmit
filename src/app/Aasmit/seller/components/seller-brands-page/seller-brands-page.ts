import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrandRequestRow } from '@modules/brands/components/brand-request-row/brand-request-row';
import { BRAND_RELATIONSHIPS, BrandRelationship } from '@modules/brands/models/brand.model';
import { BrandService } from '@modules/brands/services/brand.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';
import { SessionService } from '@users/core/services/session.service';

/** Brands this seller may use, and a form to ask for another one. */

@Component({
  selector: 'app-seller-brands-page',
  imports: [BrandRequestRow, ConsolePage, EmptyState, FormField, ReactiveFormsModule],
  templateUrl: './seller-brands-page.html',
  styleUrl: './seller-brands-page.css',
})
export class SellerBrandsPage {
  private readonly brand = inject(BrandService);
  private readonly sellerId = inject(SessionService).sellerId;
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly requests = computed(() => this.brand.requestsBySeller(this.sellerId()));
  protected readonly relationships = BRAND_RELATIONSHIPS;
  protected readonly form = this.fb.group({
    brandName: ['', [Validators.required, Validators.pattern(/\S/)]],
    relationship: ['owner' as BrandRelationship],
    proof: ['', [Validators.required, Validators.pattern(/\S/)]],
  });
  protected readonly problem = signal('');

  protected send(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const problem = this.brand.request(this.sellerId(), this.form.getRawValue());
    this.problem.set(problem ?? '');
    if (!problem) this.form.reset();
  }
}
