import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '@users/core/services/session.service';
import { CustomerAlertService } from '@modules/products/catalog/services/customer-alert.service';

/** Asks for a message when a sold out option is back. */
@Component({
  selector: 'app-stock-alert-button',
  templateUrl: './stock-alert-button.html',
  styleUrl: './stock-alert-button.css',
})
export class StockAlertButton {
  private readonly customerAlert = inject(CustomerAlertService);
  private readonly customerId = inject(SessionService).customerId;
  private readonly router = inject(Router);

  readonly variantId = input.required<string>();
  protected readonly isAsked = computed(() => this.customerAlert.hasStockAlert(this.variantId()));

  protected ask(): void {
    if (this.customerId()) void this.customerAlert.setStockAlert(this.variantId(), true);
    else void this.router.navigateByUrl('/sign-in');
  }
}
