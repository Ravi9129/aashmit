import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '@users/core/services/session.service';
import { StockAlertService } from '@modules/products/catalog/services/stock-alert.service';

/** Asks for a message when a sold out option is back. */
@Component({
  selector: 'app-stock-alert-button',
  templateUrl: './stock-alert-button.html',
  styleUrl: './stock-alert-button.css',
})
export class StockAlertButton {
  private readonly stockAlert = inject(StockAlertService);
  private readonly customerId = inject(SessionService).customerId;
  private readonly router = inject(Router);

  readonly productId = input.required<string>();
  readonly variantId = input.required<string>();
  protected readonly isAsked = computed(() =>
    this.stockAlert.has(this.customerId(), this.productId(), this.variantId()),
  );

  protected ask(): void {
    const customerId = this.customerId();
    if (customerId) this.stockAlert.add(customerId, this.productId(), this.variantId());
    else void this.router.navigateByUrl('/sign-in');
  }
}
