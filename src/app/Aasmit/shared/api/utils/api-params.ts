import { HttpParams } from '@angular/common/http';

export type ApiQueryValue = string | number | boolean | null | undefined;
export type ApiQuery = Record<string, ApiQueryValue | readonly ApiQueryValue[]>;

/** Leaves out empty values. A list becomes the same name several times. */
export function toApiParams(query: ApiQuery = {}): HttpParams {
  let params = new HttpParams();
  for (const [name, value] of Object.entries(query)) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item !== undefined && item !== null && item !== '') params = params.append(name, item);
    }
  }
  return params;
}
