import { afterRenderEffect, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { FormField } from '../form-field/form-field';

/** Asks for a reason before something is rejected, cancelled or stopped. */

@Component({
  selector: 'app-reason-dialog',
  imports: [FormField],
  templateUrl: './reason-dialog.html',
  styleUrl: './reason-dialog.css',
})
export class ReasonDialog {
  readonly heading = input.required<string>();
  readonly actionLabel = input.required<string>();
  readonly open = input.required<boolean>();
  readonly confirmed = output<string>();
  readonly closed = output<void>();

  protected readonly reason = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/)],
  });
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.open() && !dialog.open) {
        this.reason.reset();
        dialog.showModal();
      } else if (!this.open() && dialog.open) {
        dialog.close();
      }
    });
  }

  protected confirm(event: Event): void {
    event.preventDefault();
    this.reason.markAsTouched();
    if (this.reason.valid) this.confirmed.emit(this.reason.value.trim());
  }
}
