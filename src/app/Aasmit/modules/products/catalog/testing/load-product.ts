import { TestBed } from '@angular/core/testing';
import { Product } from '@shared/models/product.model';
import { CatalogService } from '../services/catalog.service';

/** A sample product the way the store gets it from the API, with the real option numbers. */
export async function loadProduct(id: string): Promise<Product> {
  const catalog = TestBed.inject(CatalogService);
  await vi.waitFor(() => {
    TestBed.tick();
    expect(catalog.productById(id)).toBeDefined();
  });
  return catalog.productById(id)!;
}
