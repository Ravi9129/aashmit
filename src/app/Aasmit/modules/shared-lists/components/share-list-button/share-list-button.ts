import { DOCUMENT } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { Icon } from '@shared/components/icon/icon';

/** Sends a link with the saved products, for a birthday or to ask for an opinion. */
@Component({
  selector: 'app-share-list-button',
  imports: [Icon],
  templateUrl: './share-list-button.html',
  styleUrl: './share-list-button.css',
})
export class ShareListButton {
  private readonly window = inject(DOCUMENT).defaultView;
  readonly productIds = input.required<readonly string[]>();
  protected readonly isCopied = signal(false);

  protected share(): void {
    const { origin } = this.window!.location;
    const url = `${origin}/shared-list?ids=${this.productIds().map(encodeURIComponent).join(',')}`;
    const navigator = this.window!.navigator;
    if (navigator.share) {
      // Closing the share window is not a problem.
      void navigator.share({ title: 'My list at Aasmit', url }).catch(() => undefined);
      return;
    }
    void navigator.clipboard?.writeText(url).then(() => this.isCopied.set(true));
  }
}
