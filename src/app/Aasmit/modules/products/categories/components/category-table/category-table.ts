import { Component, input, output } from '@angular/core';
import { ProductPicture } from '../../../product-cards/components/product-picture/product-picture';
import { CategoryRecord } from '../../models/category-record.model';

/** Categories of one department for the master team. */
@Component({
  selector: 'app-category-table',
  imports: [ProductPicture],
  templateUrl: './category-table.html',
  styleUrl: './category-table.css',
})
export class CategoryTable {
  readonly categories = input.required<readonly (CategoryRecord & { productCount: number })[]>();
  readonly edited = output<CategoryRecord>();
  readonly activeChanged = output<CategoryRecord>();

  protected withActive(category: CategoryRecord, isActive: boolean): CategoryRecord {
    return { ...category, isActive };
  }
}
