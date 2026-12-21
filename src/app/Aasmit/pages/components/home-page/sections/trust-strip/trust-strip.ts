import { Component } from '@angular/core';
import { Icon, IconName } from '@shared/components/icon/icon';
import { SITE_CONFIG } from '@shared/data/site.config';

@Component({
  selector: 'app-trust-strip',
  imports: [Icon],
  templateUrl: './trust-strip.html',
  styleUrl: './trust-strip.css',
})
export class TrustStrip {
  protected readonly promises: { icon: IconName; label: string; detail: string }[] = [
    { icon: 'cash', label: 'Cash on delivery', detail: 'Pay when it reaches you' },
    {
      icon: 'truck',
      label: 'Free shipping',
      detail: `On orders above ₹${SITE_CONFIG.freeShippingAbove}`,
    },
    {
      icon: 'returns',
      label: 'Easy returns',
      detail: `Within ${SITE_CONFIG.returnWindowDays} days of delivery`,
    },
  ];
}
