export const BULK_COLUMNS = [
  'name',
  'category',
  'brand',
  'price',
  'earlier price',
  'hsn code',
  'gst percent',
  'description',
  'highlights',
  'details',
  'sizes',
  'colours',
  'stock',
  'cash on delivery',
] as const;

/** Example file. Several values in one cell are separated by "|". */
export const BULK_TEMPLATE = [
  BULK_COLUMNS.join(','),
  'Sample cotton shirt,Shirts,Aasmit,999,1299,6205,5,"Light shirt, easy to wash",Pure cotton|Regular fit,Fabric: Cotton|Care: Machine wash,S|M|L,Maroon #7a0f2e|Navy #1f2f54,10,yes',
].join('\n');
