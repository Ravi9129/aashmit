import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';
import { SessionService } from '@users/core/services/session.service';
import { CustomerAlertService } from '@modules/products/catalog/services/customer-alert.service';

/** Switches the price alert of a product on and off. */
@Component({
  selector: 'app-price-alert-button',
  imports: [Icon],
  templateUrl: './price-alert-button.html',
  styleUrl: './price-alert-button.css',
})
export class PriceAlertButton {
  private readonly customerAlert = inject(CustomerAlertService);
  private readonly customerId = inject(SessionService).customerId;
  private readonly router = inject(Router);

  readonly product = input.required<Product>();
  protected readonly isOn = computed(() => this.customerAlert.hasPriceAlert(this.product()));

  protected toggle(): void {
    if (this.customerId()) void this.customerAlert.setPriceAlert(this.product(), !this.isOn());
    else void this.router.navigateByUrl('/sign-in');
  }
}
