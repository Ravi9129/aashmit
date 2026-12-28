import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '@shared/data/site.config';

/** Emblem and name as a link to the home page. The name is a vector picture, so it is always sharp. */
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
  protected readonly tagline = SITE_CONFIG.tagline;
  private readonly ending = computed(() => (this.light() ? '-light' : ''));
  protected readonly emblem = computed(() => `images/aasmit-mark${this.ending()}.webp`);
  protected readonly wordmark = computed(() => `images/aasmit-wordmark${this.ending()}.svg`);
}
