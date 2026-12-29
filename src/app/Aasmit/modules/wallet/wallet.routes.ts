import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const WALLET_ROUTES: Routes = [
  {
    path: 'wallet',
    title: 'Wallet | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () => import('./components/wallet-page/wallet-page').then((m) => m.WalletPage),
  },
];
