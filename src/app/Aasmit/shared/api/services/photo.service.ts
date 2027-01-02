import { inject, Injectable } from '@angular/core';
import { UserRole } from '@users/core/models/session.model';
import { ApiClient } from './api-client.service';

/** Uploads photos. The API keeps them and answers their address. */
@Injectable({ providedIn: 'root' })
export class PhotoService {
  private readonly api = inject(ApiClient);

  async upload(role: UserRole, photo: Blob): Promise<string> {
    const body = new FormData();
    body.append('photo', photo, 'photo');
    const { url } = await this.api.send(this.api.postAs<{ url: string }>(role, '/photos', body));
    return url;
  }
}
