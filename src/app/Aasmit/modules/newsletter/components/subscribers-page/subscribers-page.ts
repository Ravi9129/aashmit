import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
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
  private readonly newsletter = inject(NewsletterService);
  protected readonly subscribers = this.newsletter.list();
  protected readonly action = new ApiAction();

  protected async remove(subscriberId: number): Promise<void> {
    await this.action.run(() => this.newsletter.remove(subscriberId));
    this.subscribers.reload();
  }

  protected download(): Promise<boolean> {
    return this.action.run(async () => {
      const everyone = await this.newsletter.all();
      const rows = everyone.map(({ email, createdAt }) => [email, createdAt]);
      const url = URL.createObjectURL(
        new Blob([toCsv([['Email', 'Subscribed on'], ...rows])], { type: 'text/csv' }),
      );
      const link = document.createElement('a');
      link.href = url;
      link.download = 'newsletter.csv';
      link.click();
      URL.revokeObjectURL(url);
    });
  }
}
