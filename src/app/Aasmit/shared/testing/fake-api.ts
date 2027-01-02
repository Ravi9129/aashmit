import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { defer, of, throwError } from 'rxjs';
import { sampleCatalogAnswer } from '@modules/products/catalog/testing/sample-catalog';
import { environment } from '../../../../environments/environment';

type Answer = unknown | ((request: HttpRequest<unknown>) => unknown);

/** Answers instead of the real API. It knows the sample products. Anything else is "not found". */
@Injectable({ providedIn: 'root' })
export class FakeApi {
  private readonly answers = new Map<string, Answer>();
  /** Everything that was asked, such as `POST /auth/sign-in`, with its body. */
  readonly requests: { call: string; body: unknown; query: string }[] = [];

  /** Lets requests through, for tests that answer with Angular's own HTTP tools. */
  isOff = false;

  /** `call` is the method and the path, such as `GET /store/settings`. */
  on(call: string, answer: Answer = null): this {
    this.answers.set(call, answer);
    return this;
  }

  /** Bodies of every request with this method and path. */
  bodies(call: string): unknown[] {
    return this.requests.filter((request) => request.call === call).map(({ body }) => body);
  }

  handle(request: HttpRequest<unknown>) {
    const call = `${request.method} ${request.url.replace(environment.apiUrl, '')}`;
    this.requests.push({ call, body: request.body, query: request.params.toString() });
    const answer = this.answers.has(call)
      ? this.answers.get(call)
      : (sampleCatalogAnswer(call, new URLSearchParams(request.params.toString())) ??
        refuse(404, 'Not prepared.'));
    const result = typeof answer === 'function' ? answer(request) : answer;
    return result instanceof HttpErrorResponse
      ? throwError(() => result)
      : of(new HttpResponse({ status: 200, body: structuredClone(result) }));
  }
}

/** An answer that says no, with the reason the API would give. */
export const refuse = (status: number, detail: string) =>
  new HttpErrorResponse({ status, error: { detail } });

export const fakeApi = (): FakeApi => TestBed.inject(FakeApi);

export const fakeApiInterceptor: HttpInterceptorFn = (request, next) => {
  const api = inject(FakeApi);
  return api.isOff ? next(request) : defer(() => api.handle(request));
};
