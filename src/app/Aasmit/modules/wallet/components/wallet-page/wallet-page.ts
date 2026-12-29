import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '@users/core/services/session.service';
import { WalletService } from '../../services/wallet.service';
import { GiftCardCodeForm } from '../gift-card-code-form/gift-card-code-form';

/** Balance, gift card code and everything that came in or went out. */
@Component({
  selector: 'app-wallet-page',
  imports: [DatePipe, DecimalPipe, GiftCardCodeForm, PageHeader, RouterLink],
  templateUrl: './wallet-page.html',
  styleUrl: './wallet-page.css',
})
export class WalletPage {
  private readonly wallet = inject(WalletService);
  protected readonly customerId = inject(SessionService).customerId;
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly entries = computed(() => this.wallet.entries(this.customerId()));
  protected readonly balance = computed(() => this.wallet.balance(this.customerId()));
}
