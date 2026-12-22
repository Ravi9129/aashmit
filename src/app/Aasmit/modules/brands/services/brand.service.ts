import { inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { OWN_BRAND_ID } from '@shared/data/own-store.data';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId, toSlug } from '@shared/utils/create-id';
import { BRAND_REQUESTS, BRANDS } from '../data/brands.data';
import { Brand, BrandRequest } from '../models/brand.model';

@Injectable({ providedIn: 'root' })
export class BrandService {
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly brandRecords = inject(LocalCollectionService).open<Brand>('brands', BRANDS);
  private readonly requestRecords = inject(LocalCollectionService).open<BrandRequest>(
    'brand-requests',
    BRAND_REQUESTS,
  );

  readonly brands = this.brandRecords.all;
  readonly requests = this.requestRecords.all;

  brandById(id: string): Brand | undefined {
    return this.brandRecords.find(id);
  }

  requestsBySeller(sellerId: string): BrandRequest[] {
    return this.requests().filter((request) => request.sellerId === sellerId);
  }

  /** Brands this seller may list products under. */
  brandsForSeller(sellerId: string): Brand[] {
    return this.requestsBySeller(sellerId)
      .filter((request) => request.status === 'approved')
      .flatMap((request) => this.brandById(request.brandId) ?? []);
  }

  /** Returns a message when the request cannot be made. */
  request(
    sellerId: string,
    details: Pick<BrandRequest, 'brandName' | 'relationship' | 'proof'>,
  ): string | null {
    const brandId = toSlug(details.brandName);
    if (!brandId) return 'Enter the brand name in English letters or numbers.';
    const isRepeat = this.requestsBySeller(sellerId).some(
      (request) => request.brandId === brandId && request.status !== 'rejected',
    );
    if (isRepeat) return 'You have already asked for this brand.';
    const request: BrandRequest = {
      ...details,
      id: createId('BR'),
      sellerId,
      brandId,
      status: 'in-review',
      requestedOn: new Date().toISOString(),
    };
    this.requestRecords.save(request);
    // Our own brand is always decided by the master team.
    if (!this.settings().brandApprovalRequired && brandId !== OWN_BRAND_ID) {
      this.approve(request.id);
    }
    return null;
  }

  approve(requestId: string): void {
    const request = this.requestRecords.find(requestId);
    if (!request) return;
    if (!this.brandById(request.brandId)) {
      this.brandRecords.save({
        id: request.brandId,
        name: request.brandName.trim(),
        description: '',
        isActive: true,
      });
    }
    this.requestRecords.update(requestId, { status: 'approved', statusReason: undefined });
  }

  reject(requestId: string, statusReason: string): void {
    this.requestRecords.update(requestId, { status: 'rejected', statusReason });
  }

  setActive(brandId: string, isActive: boolean): void {
    if (brandId !== OWN_BRAND_ID) this.brandRecords.update(brandId, { isActive });
  }
}
