import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
import { BulkRequestService, MINIMUM_BULK_PIECES } from '../../services/bulk-request.service';

/** Asks for a price for many pieces. No account is needed. */
@Component({
  selector: 'app-bulk-order-page',
  imports: [EmptyState, FormField, PageHeader, ReactiveFormsModule],
  templateUrl: './bulk-order-page.html',
  styleUrl: './bulk-order-page.css',
})
export class BulkOrderPage {
  private readonly bulkRequest = inject(BulkRequestService);

  protected readonly minimum = MINIMUM_BULK_PIECES;
  protected readonly isSent = signal(false);
  protected readonly problem = signal('');
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    company: [''],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    email: ['', Validators.email],
    pieces: [50, [Validators.required, Validators.min(MINIMUM_BULK_PIECES)]],
    neededBy: [''],
    text: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(1000)]],
  });

  protected async send(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.problem.set('');
    try {
      await this.bulkRequest.send(this.form.getRawValue());
      this.isSent.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
