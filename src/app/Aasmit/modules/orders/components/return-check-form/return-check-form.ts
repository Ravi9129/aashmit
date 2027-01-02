import { Component, input, output } from '@angular/core';
import { optionLabel } from '@shared/utils/product-variants';
import { ReturnRequest } from '../../models/return-request.model';
import { ReturnStep } from '../../models/team-return.model';

/** Counts the pieces of a return that can be sold again. Only those go back in stock. */
@Component({
  selector: 'app-return-check-form',
  templateUrl: './return-check-form.html',
  styleUrl: './return-check-form.css',
})
export class ReturnCheckForm {
  readonly request = input.required<ReturnRequest>();
  readonly checked = output<NonNullable<ReturnStep['lines']>>();
  readonly closed = output<void>();
  protected readonly optionLabel = optionLabel;

  protected save(event: Event): void {
    event.preventDefault();
    const fields = new FormData(event.target as HTMLFormElement);
    this.checked.emit(
      this.request().lines.map(({ id }) => ({
        returnLineId: id!,
        goodQuantity: Number(fields.get(`line-${id}`)),
      })),
    );
  }
}
