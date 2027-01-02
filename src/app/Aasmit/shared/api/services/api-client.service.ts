import { HttpClient, HttpContext, httpResource } from '@angular/common/http';
import { computed, inject, Injectable, Injector, Resource } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '../../../../../environments/environment';
import { UserRole } from '@users/core/models/session.model';
import { EMPTY, expand, firstValueFrom, Observable, reduce } from 'rxjs';
import { API_ROLE } from '../interceptors/access-token.interceptor';
import { ApiData } from '../models/api-data.model';
import { Page } from '../models/page.model';
import { apiErrorMessage } from '../utils/api-error';
import { ApiQuery, toApiParams } from '../utils/api-params';

export interface ApiRequest {
  path: string;
  query?: ApiQuery;
  /** Sent with POST, for questions that are too long for an address. */
  body?: object;
  /** For addresses that several roles share, such as `/support/tickets`. */
  role?: UserRole;
}

/** The API sends at most this many records at once. */
const LARGEST_PAGE = 100;

/** The only way to the API. Paths start with a slash, such as `/store/products`. */
@Injectable({ providedIn: 'root' })
export class ApiClient {
  private readonly http = inject(HttpClient);
  private readonly injector = inject(Injector);

  get<T>(path: string, query?: ApiQuery): Observable<T> {
    return this.http.get<T>(environment.apiUrl + path, { params: toApiParams(query) });
  }

  post<T = void>(path: string, body: object = {}): Observable<T> {
    return this.http.post<T>(environment.apiUrl + path, body);
  }

  put<T = void>(path: string, body: object = {}): Observable<T> {
    return this.http.put<T>(environment.apiUrl + path, body);
  }

  delete<T = void>(path: string): Observable<T> {
    return this.http.delete<T>(environment.apiUrl + path);
  }

  /** For addresses that several roles share, such as `/photos` and `/auth/change-password`. */
  postAs<T = void>(role: UserRole, path: string, body: object): Observable<T> {
    const context = new HttpContext().set(API_ROLE, role);
    return this.http.post<T>(environment.apiUrl + path, body, { context });
  }

  /** Changes something and waits for the answer. Fails with the API error. */
  send<T = void>(request: Observable<T>): Promise<T> {
    return firstValueFrom(request);
  }

  /**
   * Loads by itself, and again when a signal in `request` changes. `undefined` loads nothing, for
   * example while nobody is signed in. `read` changes the answer into what the pages use.
   */
  load<TAnswer, T = TAnswer>(
    request: () => ApiRequest | string | undefined,
    start: T,
    read: (answer: TAnswer) => T = (answer) => answer as unknown as T,
  ): ApiData<T> {
    const resource = httpResource<T>(
      () => {
        const wanted = request();
        if (wanted === undefined) return undefined;
        const { path, query, body, role }: ApiRequest =
          typeof wanted === 'string' ? { path: wanted } : wanted;
        return {
          url: environment.apiUrl + path,
          params: toApiParams(query),
          ...(role && { context: new HttpContext().set(API_ROLE, role) }),
          ...(body && { method: 'POST', body }),
        };
      },
      { injector: this.currentInjector(), parse: (answer) => read(answer as TAnswer) },
    );
    return this.toData(resource, start, (value) => resource.set(value));
  }

  /** Loads every page of a list, for places that need all records at once. */
  loadAll<T>(request: () => Pick<ApiRequest, 'path' | 'query'> | undefined): ApiData<Page<T>> {
    const resource = rxResource({
      params: request,
      stream: ({ params: { path, query } }) => this.all<T>(path, query),
      injector: this.currentInjector(),
    });
    return this.toData<Page<T>>(resource, { items: [], total: 0 }, (value) => resource.set(value));
  }

  /** Every record of a list in one answer. */
  all<T>(path: string, query?: ApiQuery): Observable<Page<T>> {
    const read = (page: number) =>
      this.get<Page<T>>(path, { ...query, page, pageSize: LARGEST_PAGE });
    return read(1).pipe(
      expand(({ items, total }, index) =>
        items.length && (index + 1) * LARGEST_PAGE < total ? read(index + 2) : EMPTY,
      ),
      reduce((all, { items, total }) => ({ items: [...all.items, ...items], total }), {
        items: [],
        total: 0,
      } as Page<T>),
    );
  }

  private toData<T>(
    resource: Resource<T | undefined> & { reload(): boolean },
    start: T,
    set: (value: T) => void,
  ): ApiData<T> {
    return {
      value: computed(() => (resource.hasValue() ? (resource.value() as T) : start)),
      isLoading: resource.isLoading,
      isLoaded: computed(() => resource.hasValue()),
      problem: computed(() => (resource.error() ? apiErrorMessage(resource.error()) : '')),
      reload: () => void resource.reload(),
      set,
    };
  }

  /** A page that loads something stops loading it when the person leaves. */
  private currentInjector(): Injector {
    try {
      return inject(Injector);
    } catch {
      return this.injector;
    }
  }
}
