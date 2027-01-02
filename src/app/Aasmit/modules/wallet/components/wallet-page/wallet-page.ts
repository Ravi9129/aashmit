import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { CREDIT_REASON_LABELS } from '../../data/credit-reasons.data';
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
  protected readonly wallet = inject(WalletService).wallet;
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly labels = CREDIT_REASON_LABELS;
}
