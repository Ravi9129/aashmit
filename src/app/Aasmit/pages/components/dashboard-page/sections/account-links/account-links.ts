import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon, IconName } from '@shared/components/icon/icon';

/** Ways into the other account pages. */

@Component({
  selector: 'app-account-links',
  imports: [Icon, RouterLink],
  templateUrl: './account-links.html',
  styleUrl: './account-links.css',
})
export class AccountLinks {
  protected readonly links: { icon: IconName; label: string; path: string }[] = [
    { icon: 'box', label: 'Your orders', path: '/orders' },
    { icon: 'cash', label: 'Payments and refunds', path: '/payments' },
    { icon: 'gift', label: 'Reward points', path: '/rewards' },
    { icon: 'bell', label: 'Notifications', path: '/notifications' },
    { icon: 'pin', label: 'Saved addresses', path: '/addresses' },
    { icon: 'user', label: 'Your details', path: '/profile' },
    { icon: 'heart', label: 'Support', path: '/support' },
    { icon: 'store', label: 'Sell on Aasmit', path: '/seller/register' },
  ];
}
