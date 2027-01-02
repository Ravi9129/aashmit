import { Component, effect, inject, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiAction } from '@shared/api/utils/api-action';
import { BannerEditor } from '@modules/banners/components/banner-editor/banner-editor';
import { Banner, BannerDraft } from '@modules/banners/models/banner.model';
import { BannerService } from '@modules/banners/services/banner.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { MasterSettingsService } from '../../services/master-settings.service';

/** Home page banners and the message above the navbar. */
@Component({
  selector: 'app-banners-page',
  imports: [BannerEditor, ConsolePage, FormField, RouterLink, ToggleField],
  templateUrl: './banners-page.html',
  styleUrl: './banners-page.css',
})
export class BannersPage {
  private readonly banner = inject(BannerService);
  private readonly masterSettings = inject(MasterSettingsService);
  private readonly marketplaceSettings = inject(MarketplaceSettingsService);

  protected readonly categories = inject(CatalogService).filledCategories;
  protected readonly banners = this.banner.list();
  protected readonly action = new ApiAction();
  protected readonly announcement = new FormControl('', {
    nonNullable: true,
    validators: Validators.maxLength(90),
  });
  protected readonly isSaved = signal(false);
  /** The banner that is being changed. */
  protected readonly editingId = signal<number | null>(null);

  constructor() {
    effect(() => {
      const { announcement } = this.marketplaceSettings.settings();
      // Not while the person is typing.
      if (this.announcement.pristine) this.announcement.setValue(announcement);
    });
  }

  protected async saveAnnouncement(): Promise<void> {
    if (this.announcement.invalid) return;
    const announcement = this.announcement.value.trim();
    if (!(await this.action.run(() => this.masterSettings.change({ announcement })))) return;
    this.announcement.markAsPristine();
    this.isSaved.set(true);
  }

  protected add(draft: BannerDraft): Promise<void> {
    const position = Math.max(0, ...this.banners.value().map((banner) => banner.position)) + 1;
    return this.save(() => this.banner.add(draft, position));
  }

  protected change(banner: Banner, changes: Partial<Banner>): Promise<void> {
    return this.save(() => this.banner.change(banner, changes));
  }

  protected remove({ bannerId }: Banner): Promise<void> {
    return this.save(() => this.banner.remove(bannerId));
  }

  private async save(work: () => Promise<void>): Promise<void> {
    if (await this.action.run(work)) this.editingId.set(null);
    this.banners.reload();
  }
}
