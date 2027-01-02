import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '@shared/data/site.config';
import { StoreLogoService } from '@shared/services/store-logo.service';

/**
 * The logo as a link to the home page. Its emblem is the first letter of the name: A + asmit.
 * Shows the logo that the master team uploaded instead, if there is one.
 */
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
  protected readonly builtInLogo = computed(
    () => `images/aasmit-logo${this.light() ? '-light' : ''}.svg`,
  );
}
