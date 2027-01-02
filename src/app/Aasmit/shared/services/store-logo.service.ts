import { Injectable, signal } from '@angular/core';
import { SITE_CONFIG } from '../data/site.config';

export interface StoreLogo {
  /** Empty shows the built-in logo. */
  url: string;
  /** For dark backgrounds. Empty puts the normal logo on a light plate. */
  lightUrl: string;
  tagline: string;
}

export const DEFAULT_LOGO: StoreLogo = { url: '', lightUrl: '', tagline: SITE_CONFIG.tagline };

/** The logo in use. The master team changes it on the "Store design" page. */
@Injectable({ providedIn: 'root' })
export class StoreLogoService {
  readonly logo = signal<StoreLogo>(DEFAULT_LOGO);
}
