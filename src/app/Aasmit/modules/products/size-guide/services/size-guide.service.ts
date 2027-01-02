import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SizeGuideDraft, SizeGuideRecord, SizeGuideTable } from '../models/size-guide.model';

/** Size tables of the store. */
@Injectable({ providedIn: 'root' })
export class SizeGuideService {
  private readonly api = inject(ApiClient);
  readonly guides = this.api.load<SizeGuideRecord[]>(() => '/store/size-guides', []);

  bySlug(slug: string | undefined): SizeGuideTable | undefined {
    return this.guides.value().find((guide) => guide.slug === slug);
  }

  /** Adds a table, or changes the one with this number. Only for the master team. */
  async save(draft: SizeGuideDraft, sizeGuideId?: number): Promise<void> {
    const path = '/master/size-guides';
    await this.api.send(
      sizeGuideId ? this.api.put(`${path}/${sizeGuideId}`, draft) : this.api.post(path, draft),
    );
    this.guides.reload();
  }
}
