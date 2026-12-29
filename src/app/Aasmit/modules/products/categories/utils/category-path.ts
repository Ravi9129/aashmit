import { Category } from '@shared/models/product.model';

export const departmentPath = (slug: string): string => `/category/${slug}`;

export const categoryPath = ({ department, slug }: Pick<Category, 'department' | 'slug'>): string =>
  `${departmentPath(department)}/${slug}`;
