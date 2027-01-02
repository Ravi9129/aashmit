import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { StoreBrand } from '../models/store-brand.model';

/** Brands that shoppers can buy now. */
@Injectable({ providedIn: 'root' })
export class StoreBrandService {
  readonly brands = inject(ApiClient).load<StoreBrand[]>(() => '/store/brands', []);
}
