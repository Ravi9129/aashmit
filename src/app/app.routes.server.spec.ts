import { routes } from './app.routes';
import { serverRoutes } from './app.routes.server';

describe('serverRoutes', () => {
  it('knows every store page, so none is answered as "not found"', () => {
    const known = serverRoutes.map(({ path }) => path);
    const pages = routes.find(({ path }) => path === '')?.children ?? [];
    const missing = pages
      .map(({ path }) => path ?? '')
      .filter((path) => path !== '**' && !known.includes(path));
    expect(missing).toEqual([]);
  });
});
