import { Routes } from '@angular/router';

export const COLLECTION_ROUTES: Routes = [
  {
    path: 'collections',
    title: 'Collections | Aasmit',
    loadComponent: () =>
      import('./components/collections-page/collections-page').then((m) => m.CollectionsPage),
  },
  {
    path: 'collections/:collectionId',
    title: 'Collection | Aasmit',
    loadComponent: () =>
      import('./components/collection-page/collection-page').then((m) => m.CollectionPage),
  },
];
