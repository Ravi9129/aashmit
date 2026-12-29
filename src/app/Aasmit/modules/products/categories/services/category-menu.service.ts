import { computed, inject, Injectable } from '@angular/core';
import { HELP_GROUPS } from '@shared/data/navigation.data';
import { NavGroup, NavMenu } from '@shared/models/navigation.model';
import { Category } from '@shared/models/product.model';
import { CatalogService } from '../../catalog/services/catalog.service';
import { categoryPath, departmentPath } from '../utils/category-path';
import { CategoryService } from './category.service';

const MAX_LINKS = 8;
/** More departments go together under "More", so the navbar never gets too long. */
const MAX_NAVBAR_MENUS = 2;
const MAX_FOOTER_MENUS = 2;

const toGroup = ({ label, links }: NavMenu): NavGroup => ({ heading: label, links });

/** Links to departments and categories that have something to buy. */
@Injectable({ providedIn: 'root' })
export class CategoryMenuService {
  private readonly category = inject(CategoryService);
  private readonly catalog = inject(CatalogService);

  readonly menus = computed<NavMenu[]>(() =>
    this.category.departments().flatMap(({ slug, label }) => {
      const links = this.catalog
        .filledCategories()
        .filter(({ department }) => department === slug)
        .slice(0, MAX_LINKS)
        .map((category) => ({ label: category.label, path: categoryPath(category) }));
      const allLabel = `View all ${label.toLowerCase()}`;
      return links.length ? [{ label, path: departmentPath(slug), allLabel, links }] : [];
    }),
  );

  readonly navbarMenus = computed<NavMenu[]>(() => {
    const rest = this.menus().slice(MAX_NAVBAR_MENUS);
    const links = rest.slice(0, MAX_LINKS).map(({ label, path }) => ({ label, path }));
    return [
      ...this.menus().slice(0, MAX_NAVBAR_MENUS),
      ...(rest.length
        ? [{ label: 'More', path: '/categories', allLabel: 'All categories', links }]
        : []),
    ];
  });

  readonly footerGroups = computed<NavGroup[]>(() => [
    ...this.menus().slice(0, MAX_FOOTER_MENUS).map(toGroup),
    ...HELP_GROUPS,
  ]);

  /** For the phone menu and the page of all pages. */
  readonly allGroups = computed<NavGroup[]>(() => [...this.menus().map(toGroup), ...HELP_GROUPS]);

  /** The category whose picture stands next to a link, by address. */
  readonly pictures = computed(() => {
    const categories = this.catalog.filledCategories();
    return new Map<string, Category>([
      // The first category stands for its department.
      ...categories
        .map((category) => [departmentPath(category.department), category] as const)
        .reverse(),
      ...categories.map((category) => [categoryPath(category), category] as const),
    ]);
  });
}
