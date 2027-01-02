import { Component, computed, inject, signal } from '@angular/core';
import { PageContentService } from '@pages/services/page-content.service';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StoreDetailsService } from '@shared/services/store-details.service';

@Component({
  selector: 'app-faq-page',
  imports: [Icon, PageHeader],
  templateUrl: './faq-page.html',
  styleUrl: './faq-page.css',
})
export class FaqPage {
  private readonly content = inject(PageContentService);

  protected readonly details = inject(StoreDetailsService).details;
  protected readonly query = signal('');

  protected readonly topics = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.content
      .faqTopics()
      .map((topic) => ({
        ...topic,
        items: topic.items.filter((item) =>
          `${item.question} ${item.answer}`.toLowerCase().includes(query),
        ),
      }))
      .filter((topic) => topic.items.length);
  });
}
