import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { toCsv } from '@shared/utils/csv';
import { NewsletterService } from '../../services/newsletter.service';

/** The master team sees who asked for news and can take the list to an email service. */
@Component({
  selector: 'app-subscribers-page',
  imports: [ConsolePage, DatePipe, EmptyState],
  templateUrl: './subscribers-page.html',
  styleUrl: './subscribers-page.css',
})
export class SubscribersPage {
  protected readonly newsletter = inject(NewsletterService);

  protected download(): void {
    const rows = this.newsletter.subscribers().map(({ id, subscribedOn }) => [id, subscribedOn]);
    const url = URL.createObjectURL(
      new Blob([toCsv([['Email', 'Subscribed on'], ...rows])], { type: 'text/csv' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'newsletter.csv';
    link.click();
    URL.revokeObjectURL(url);
  }
}
