import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '@shared/data/site.config';
import { StoreLogoService } from '@shared/services/store-logo.service';

/** Emblem and name as a link to the home page, or the logo that the master team uploaded. */
@Component({
  selector: 'app-brand-logo',
  imports: [RouterLink],
  templateUrl: './brand-logo.html',
  styleUrl: './brand-logo.css',
})
export class BrandLogo {
  /** For dark backgrounds. */
  readonly light = input(false);
  /** Adds the line of words under the name. */
  readonly withTagline = input(false);

  protected readonly brandName = SITE_CONFIG.brandName;
  protected readonly logo = inject(StoreLogoService).logo;
  /** Uploaded picture, if there is one. */
  protected readonly ownLogo = computed(() => {
    const { url, lightUrl } = this.logo();
    return (this.light() && lightUrl) || url;
  });
  protected readonly needsPlate = computed(() => this.light() && !this.logo().lightUrl);
  private readonly ending = computed(() => (this.light() ? '-light' : ''));
  protected readonly emblem = computed(() => `images/aasmit-mark${this.ending()}.webp`);
  protected readonly wordmark = computed(() => `images/aasmit-wordmark${this.ending()}.svg`);
}
