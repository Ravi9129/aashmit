import { Routes } from '@angular/router';

export const PRODUCT_ROUTES: Routes = [
  {
    path: 'products',
    title: 'All products | Aasmit',
    loadComponent: () =>
      import('./components/product-list-page/product-list-page').then((m) => m.ProductListPage),
  },
  {
    // The page sets its own title from the product.
    path: 'products/:productId',
    loadComponent: () =>
      import('./components/product-detail-page/product-detail-page').then(
        (m) => m.ProductDetailPage,
      ),
  },
];
