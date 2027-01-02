import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Banner, BannerDraft } from '../models/banner.model';

const PATH = '/master/banners';

/** Slides at the top of the home page. The API picks a text colour that can be read. */
@Injectable({ providedIn: 'root' })
export class BannerService {
  private readonly api = inject(ApiClient);

  list(): ApiData<Banner[]> {
    return this.api.load<Banner[]>(() => PATH, []);
  }

  add(draft: BannerDraft, position: number): Promise<void> {
    return this.api.send(
      this.api.post(PATH, { ...draft, position, followsTheme: false, isActive: true }),
    );
  }

  change(banner: Banner, changes: Partial<Banner>): Promise<void> {
    const { bannerId, backgroundColor, followsTheme, ...rest } = { ...banner, ...changes };
    return this.api.send(
      this.api.put(`${PATH}/${bannerId}`, {
        ...rest,
        backgroundColor,
        // An own colour no longer follows the theme.
        followsTheme: followsTheme && backgroundColor === banner.backgroundColor,
      }),
    );
  }

  remove(bannerId: number): Promise<void> {
    return this.api.send(this.api.delete(`${PATH}/${bannerId}`));
  }
}
