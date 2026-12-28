import { Routes } from '@angular/router';

export const ARTICLE_ROUTES: Routes = [
  {
    path: 'style-guide',
    title: 'Style guide | Aasmit',
    loadComponent: () =>
      import('./components/article-list-page/article-list-page').then((m) => m.ArticleListPage),
  },
  {
    path: 'style-guide/:articleId',
    title: 'Style guide | Aasmit',
    loadComponent: () =>
      import('./components/article-page/article-page').then((m) => m.ArticlePage),
  },
];
