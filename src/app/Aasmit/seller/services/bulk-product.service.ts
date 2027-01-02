import { Injectable } from '@angular/core';
import { parseCsv } from '@shared/utils/csv';
import { BULK_COLUMNS } from '../data/bulk-template.data';
import { BulkProductRow } from '../models/bulk-product.model';
import { ProductChoices } from '../models/product-choices.model';

const MAX_PRODUCTS = 200;
const split = (cell: string) =>
  cell
    .split('|')
    .map((value) => value.trim())
    .filter(Boolean);
const isSame = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Changes a CSV file into product drafts and finds the mistakes in it. */
@Injectable({ providedIn: 'root' })
export class BulkProductService {
  /** Returns the rows, or one problem that concerns the whole file. */
  read(text: string, choices: ProductChoices): BulkProductRow[] | string {
    const [header = [], ...rows] = parseCsv(text);
    const missing = BULK_COLUMNS.filter((column) => !header.some((cell) => isSame(cell, column)));
    if (missing.length) return `These columns are missing: ${missing.join(', ')}.`;
    if (!rows.length) return 'The file has no products.';
    if (rows.length > MAX_PRODUCTS) return `Add up to ${MAX_PRODUCTS} products at a time.`;
    return rows.map((cells, index) => {
      const cell = (column: (typeof BULK_COLUMNS)[number]) =>
        cells[header.findIndex((name) => isSame(name, column))] ?? '';
      return this.toRow(cell, index + 2, choices);
    });
  }

  private toRow(
    cell: (column: (typeof BULK_COLUMNS)[number]) => string,
    line: number,
    { categories, brands }: ProductChoices,
  ): BulkProductRow {
    const category = categories.find(
      ({ slug, label }) => isSame(slug, cell('category')) || isSame(label, cell('category')),
    );
    const brand = brands.find(({ name }) => isSame(name, cell('brand')));
    const price = Number(cell('price'));
    const earlierPrice = Number(cell('earlier price'));
    const stock = Number(cell('stock'));
    const hsnCode = cell('hsn code');
    const gst = cell('gst percent');
    const colors = split(cell('colours')).map((text) => /^(.+?)\s*(#[0-9a-f]{6})$/i.exec(text));
    const problems = [
      !cell('name') && 'Name is missing',
      !category && `Category "${cell('category')}" does not exist`,
      !brand && `You cannot sell the brand "${cell('brand')}"`,
      !(price > 0) && 'Price must be a number above 0',
      !(earlierPrice >= 0) && 'Earlier price must be a number',
      hsnCode !== '' && !/^\d{4,8}$/.test(hsnCode) && 'An HSN code has 4 to 8 digits',
      !(Number(gst) >= 0 && Number(gst) <= 100) && 'GST percent must be from 0 to 100',
      !cell('description') && 'Description is missing',
      (!colors.length || colors.includes(null)) && 'Write colours like Maroon #7a0f2e',
      !(Number.isInteger(stock) && stock >= 0) && 'Stock must be a whole number',
    ].filter((problem) => problem !== false);
    return {
      line,
      name: cell('name'),
      problems,
      draft: {
        name: cell('name'),
        categoryId: `${category?.categoryId ?? ''}`,
        brandId: `${brand?.brandId ?? ''}`,
        price,
        compareAtPrice: earlierPrice,
        hsnCode,
        gstPercent: gst === '' ? null : Number(gst),
        description: cell('description'),
        highlights: split(cell('highlights')).join('\n'),
        details: split(cell('details')).join('\n'),
        sizes: split(cell('sizes')).join(', '),
        colors: colors.flatMap((match) =>
          match ? [{ name: match[1], colorCode: match[2], imageUrls: [], spinImageUrls: [] }] : [],
        ),
        startingStock: stock,
        isCashOnDeliveryAllowed: !isSame(cell('cash on delivery'), 'no'),
      },
    };
  }
}
