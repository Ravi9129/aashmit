import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';

const STRUCTURED_DATA_ID = 'structured-data';

/** Description and structured data that search engines read. */
@Injectable({ providedIn: 'root' })
export class PageSeoService {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly siteDescription =
    this.meta.getTag('name="description"')?.getAttribute('content') ?? '';

  describe(description: string, structuredData?: Record<string, unknown>): void {
    this.meta.updateTag({ name: 'description', content: description });
    this.document.getElementById(STRUCTURED_DATA_ID)?.remove();
    if (!structuredData) return;
    const script = this.document.createElement('script');
    script.id = STRUCTURED_DATA_ID;
    script.type = 'application/ld+json';
    // "<" could end the script tag, and product text is written by sellers.
    script.textContent = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
    this.document.head.appendChild(script);
  }

  /** Back to the description of the whole site. */
  reset(): void {
    this.describe(this.siteDescription);
  }
}
