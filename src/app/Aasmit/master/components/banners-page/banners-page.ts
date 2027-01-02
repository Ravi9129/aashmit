import { Component, inject, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BannerEditor } from '@modules/banners/components/banner-editor/banner-editor';
import { BannerDraft, BannerService } from '@modules/banners/services/banner.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';

/** Home page banners and the message above the navbar. */
@Component({
  selector: 'app-banners-page',
  imports: [BannerEditor, ConsolePage, FormField, RouterLink, ToggleField],
  templateUrl: './banners-page.html',
  styleUrl: './banners-page.css',
})
export class BannersPage {
  private readonly banner = inject(BannerService);
  private readonly marketplaceSettings = inject(MarketplaceSettingsService);
  protected readonly categories = inject(CatalogService).categories;
  protected readonly banners = this.banner.banners;
  protected readonly announcement = new FormControl(
    this.marketplaceSettings.settings().announcement,
    { nonNullable: true, validators: Validators.maxLength(90) },
  );
  protected readonly isSaved = signal(false);
  /** The banner that is being changed. */
  protected readonly editingId = signal<string | null>(null);

  protected saveAnnouncement(): void {
    if (this.announcement.invalid) return;
    this.marketplaceSettings.update({ announcement: this.announcement.value.trim() });
    this.isSaved.set(true);
  }

  protected change(id: string, draft: BannerDraft): void {
    this.banner.change(id, draft);
    this.editingId.set(null);
  }

  protected add(draft: BannerDraft): void {
    this.banner.add(draft);
  }

  protected setActive(id: string, isActive: boolean): void {
    this.banner.setActive(id, isActive);
  }

  protected remove(id: string): void {
    this.banner.remove(id);
  }
}
