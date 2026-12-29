import { Routes } from '@angular/router';

const loadCategoryPage = () =>
  import('./categories/components/category-page/category-page').then((m) => m.CategoryPage);

export const PRODUCT_ROUTES: Routes = [
  {
    path: 'categories',
    title: 'All categories | Aasmit',
    loadComponent: () =>
      import('./categories/components/category-list-page/category-list-page').then(
        (m) => m.CategoryListPage,
      ),
  },
  // One page for every category. It sets its own title.
  { path: 'category/:department', loadComponent: loadCategoryPage },
  { path: 'category/:department/:category', loadComponent: loadCategoryPage },
  {
    path: 'products',
    title: 'All products | Aasmit',
    loadComponent: () =>
      import('@modules/products/product-list/components/product-list-page/product-list-page').then(
        (m) => m.ProductListPage,
      ),
  },
  {
    // The page sets its own title from the product.
    path: 'products/:productId',
    loadComponent: () =>
      import('@modules/products/product-detail/components/product-detail-page/product-detail-page').then(
        (m) => m.ProductDetailPage,
      ),
  },
];
