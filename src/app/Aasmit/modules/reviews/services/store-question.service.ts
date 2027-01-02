import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { StoreQuestion } from '../models/store-question.model';

/** Questions about products that a seller answered. */
@Injectable({ providedIn: 'root' })
export class StoreQuestionService {
  private readonly api = inject(ApiClient);

  answeredFor(slug: () => string): ApiData<StoreQuestion[]> {
    return this.api.load<Page<StoreQuestion> | StoreQuestion[], StoreQuestion[]>(
      () => `/store/products/${encodeURIComponent(slug())}/questions`,
      [],
      (answer) => (Array.isArray(answer) ? answer : answer.items),
    );
  }

  async ask(productSlug: string, question: string): Promise<void> {
    await this.api.send(this.api.post('/customer/questions', { productSlug, question }));
  }
}
